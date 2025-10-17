from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import aiohttp
import asyncio
from nio import AsyncClient, MatrixRoom, RoomMessageText, crypto
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Matrix Configuration
MATRIX_HOMESERVER = os.environ.get('MATRIX_HOMESERVER', 'http://localhost:8008')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Matrix client storage
matrix_clients = {}

# Define Models
class MatrixRegisterRequest(BaseModel):
    username: str
    password: str

class MatrixLoginRequest(BaseModel):
    username: str
    password: str

class MatrixLoginResponse(BaseModel):
    user_id: str
    access_token: str
    device_id: str

class RoomCreateRequest(BaseModel):
    name: str
    is_encrypted: bool = True

class MessageSendRequest(BaseModel):
    room_id: str
    message: str
    access_token: str

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    matrix_id: str
    access_token: str
    device_id: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Matrix Integration Endpoints
@api_router.post("/matrix/register")
async def register_matrix_user(req: MatrixRegisterRequest):
    """
    Register a new user on the Matrix homeserver
    """
    try:
        async with aiohttp.ClientSession() as session:
            # First, get a session for registration
            async with session.post(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/register",
                json={}
            ) as resp:
                data = await resp.json()
                session_id = data.get('session')
            
            # Register the user
            async with session.post(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/register",
                json={
                    "auth": {"type": "m.login.dummy", "session": session_id},
                    "username": req.username,
                    "password": req.password
                }
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    
                    # Store user in MongoDB
                    user = User(
                        matrix_id=data['user_id'],
                        access_token=data['access_token'],
                        device_id=data['device_id']
                    )
                    doc = user.model_dump()
                    doc['created_at'] = doc['created_at'].isoformat()
                    await db.users.insert_one(doc)
                    
                    return {
                        "success": True,
                        "user_id": data['user_id'],
                        "access_token": data['access_token'],
                        "device_id": data['device_id']
                    }
                else:
                    error_data = await resp.json()
                    raise HTTPException(status_code=resp.status, detail=error_data)
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/matrix/login", response_model=MatrixLoginResponse)
async def login_matrix_user(req: MatrixLoginRequest):
    """
    Login to Matrix homeserver
    """
    try:
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/login",
                json={
                    "type": "m.login.password",
                    "user": req.username,
                    "password": req.password
                }
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    
                    # Update or create user in MongoDB
                    existing = await db.users.find_one({"matrix_id": data['user_id']})
                    if existing:
                        await db.users.update_one(
                            {"matrix_id": data['user_id']},
                            {"$set": {
                                "access_token": data['access_token'],
                                "device_id": data['device_id']
                            }}
                        )
                    else:
                        user = User(
                            matrix_id=data['user_id'],
                            access_token=data['access_token'],
                            device_id=data['device_id']
                        )
                        doc = user.model_dump()
                        doc['created_at'] = doc['created_at'].isoformat()
                        await db.users.insert_one(doc)
                    
                    return MatrixLoginResponse(
                        user_id=data['user_id'],
                        access_token=data['access_token'],
                        device_id=data['device_id']
                    )
                else:
                    error_data = await resp.json()
                    raise HTTPException(status_code=resp.status, detail=error_data)
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/matrix/rooms")
async def get_rooms(access_token: str):
    """
    Get list of joined rooms
    """
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/joined_rooms",
                headers={"Authorization": f"Bearer {access_token}"}
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return data
                else:
                    raise HTTPException(status_code=resp.status, detail="Failed to fetch rooms")
    except Exception as e:
        logger.error(f"Get rooms error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/matrix/room/create")
async def create_room(req: RoomCreateRequest, access_token: str):
    """
    Create a new Matrix room
    """
    try:
        async with aiohttp.ClientSession() as session:
            room_config = {
                "name": req.name,
                "preset": "private_chat",
                "visibility": "private"
            }
            
            if req.is_encrypted:
                room_config["initial_state"] = [
                    {
                        "type": "m.room.encryption",
                        "state_key": "",
                        "content": {
                            "algorithm": "m.megolm.v1.aes-sha2"
                        }
                    }
                ]
            
            async with session.post(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/createRoom",
                headers={"Authorization": f"Bearer {access_token}"},
                json=room_config
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return data
                else:
                    error_data = await resp.json()
                    raise HTTPException(status_code=resp.status, detail=error_data)
    except Exception as e:
        logger.error(f"Create room error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/matrix/sync")
async def matrix_sync(access_token: str, since: Optional[str] = None, timeout: int = 30000):
    """
    Sync messages from Matrix
    """
    try:
        params = {"timeout": timeout}
        if since:
            params["since"] = since
        
        async with aiohttp.ClientSession() as session:
            async with session.get(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/sync",
                headers={"Authorization": f"Bearer {access_token}"},
                params=params
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return data
                else:
                    raise HTTPException(status_code=resp.status, detail="Sync failed")
    except Exception as e:
        logger.error(f"Sync error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/matrix/message/send")
async def send_message(req: MessageSendRequest):
    """
    Send a message to a Matrix room
    """
    try:
        txn_id = str(uuid.uuid4())
        async with aiohttp.ClientSession() as session:
            async with session.put(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/rooms/{req.room_id}/send/m.room.message/{txn_id}",
                headers={"Authorization": f"Bearer {req.access_token}"},
                json={
                    "msgtype": "m.text",
                    "body": req.message
                }
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return {"success": True, "event_id": data.get('event_id')}
                else:
                    error_data = await resp.json()
                    raise HTTPException(status_code=resp.status, detail=error_data)
    except Exception as e:
        logger.error(f"Send message error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/matrix/room/messages")
async def get_room_messages(room_id: str, access_token: str, limit: int = 50):
    """
    Get messages from a specific room
    """
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(
                f"{MATRIX_HOMESERVER}/_matrix/client/r0/rooms/{room_id}/messages",
                headers={"Authorization": f"Bearer {access_token}"},
                params={"dir": "b", "limit": limit}
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return data
                else:
                    raise HTTPException(status_code=resp.status, detail="Failed to fetch messages")
    except Exception as e:
        logger.error(f"Get messages error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "matrix_homeserver": MATRIX_HOMESERVER
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()