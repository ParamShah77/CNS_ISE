# Quick Start Guide - Matrix Secure Messaging

## System Status Check

```bash
# Check all services
curl http://localhost:8008/_matrix/client/versions  # Matrix Synapse
curl http://localhost:8001/api/health              # Backend API
curl http://localhost:3000                          # Frontend

# View logs
tail -f /app/matrix-synapse/synapse.log            # Matrix logs
tail -f /var/log/supervisor/backend.err.log        # Backend logs
tail -f /var/log/supervisor/frontend.err.log       # Frontend logs
```

## Start/Stop Services

```bash
# Backend & Frontend (supervised)
sudo supervisorctl restart backend
sudo supervisorctl restart frontend

# Matrix Synapse
pkill -f synapse  # Stop
cd /app/matrix-synapse && python -m synapse.app.homeserver -c homeserver.yaml > synapse.log 2>&1 &  # Start
```

## Quick Demo (5 minutes)

### 1. Access the App
Open browser: `http://localhost:3000`

### 2. Register User
- Username: `alice`
- Password: `secure123`
- Click "Create Account"
- You'll get Matrix ID: `@alice:localhost`

### 3. Create Encrypted Room
- Click "+ Create Room" button
- Name: "My Secure Chat"
- Notice: "🔒 End-to-end encryption enabled"
- Click "Create Room"

### 4. Send Messages
- Select the room from sidebar
- Type a message in the composer
- Press Enter or click Send
- See the message appear with encryption indicators

### 5. Demo Multiple Clients (Optional)

**Terminal 1:**
```bash
cd /app/frontend
PORT=3000 yarn start
```

**Terminal 2 (New theme):**
```bash
cp -r /app/frontend /tmp/frontend-app2
cd /tmp/frontend-app2
sed -i 's/data-theme="aqua-cipher"/data-theme="graphite-mist"/' public/index.html
PORT=3001 yarn start
```

Open both:
- `http://localhost:3000` (Aqua Cipher - Teal theme)
- `http://localhost:3001` (Graphite Mist - Steel blue theme)

Login with **same credentials** on both, watch messages sync in real-time!

## Test Commands

```bash
# Run automated tests
bash /tmp/test_matrix_system.sh

# Test registration
curl -X POST http://localhost:8001/api/matrix/register \
  -H "Content-Type: application/json" \
  -d '{"username":"bob","password":"test123"}'

# Test room creation (replace ACCESS_TOKEN)
curl -X POST "http://localhost:8001/api/matrix/room/create?access_token=YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Room","is_encrypted":true}'
```

## Troubleshooting

### Synapse Not Running
```bash
# Check process
ps aux | grep synapse

# Restart
pkill -f synapse
cd /app/matrix-synapse
python -m synapse.app.homeserver -c homeserver.yaml > synapse.log 2>&1 &
sleep 5
curl http://localhost:8008/_matrix/client/versions
```

### Frontend Build Issues
```bash
cd /app/frontend
rm -rf node_modules
yarn install
yarn start
```

### Port Already in Use
```bash
# Check what's using the port
lsof -i :3000

# Kill process
kill -9 <PID>
```

## CNS Principles Demonstrated

✅ **Decentralized Identity**: Matrix ID `@user:homeserver` - portable across servers
✅ **E2E Encryption**: Megolm protocol - server stores only ciphertext  
✅ **Interoperability**: Three different apps share same identity & rooms
✅ **Protocol Uniformity**: Standard Matrix Client-Server API
✅ **Real-time Sync**: Messages appear instantly across all clients
✅ **Metadata Minimization**: Local homeserver reduces external exposure

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Frontend 1    │     │   Frontend 2    │     │   Frontend 3    │
│  (Aqua Cipher)  │     │ (Graphite Mist) │     │  (Canyon Mint)  │
│   Port 3000     │     │   Port 3001     │     │   Port 3002     │
└────────┬────────┘     └────────┬────────┘     └────────┬────────┘
         │                       │                        │
         └───────────────────────┼────────────────────────┘
                                 │
                          ┌──────▼──────┐
                          │   Backend   │
                          │   FastAPI   │
                          │  Port 8001  │
                          └──────┬──────┘
                                 │
                    ┌────────────┼────────────┐
                    │                         │
              ┌─────▼──────┐          ┌──────▼─────┐
              │   Matrix   │          │  MongoDB   │
              │  Synapse   │          │            │
              │ Port 8008  │          │ Port 27017 │
              └────────────┘          └────────────┘
```

## Key Files

- `/app/backend/server.py` - FastAPI backend with Matrix integration
- `/app/frontend/src/App.js` - React frontend with Matrix SDK
- `/app/matrix-synapse/homeserver.yaml` - Matrix Synapse config
- `/app/README.md` - Full documentation
- `/app/MULTI_APP_SETUP.md` - Multi-app configuration

## Default Credentials (For Testing)

**Registration is open**, create any user:
- Username: anything (letters/numbers)
- Password: anything (min 6 chars recommended)
- Matrix ID format: `@username:localhost`

## URLs

- **Matrix Synapse**: http://localhost:8008
- **Backend API**: http://localhost:8001/api
- **API Health**: http://localhost:8001/api/health
- **Frontend App**: http://localhost:3000

---

**Ready to build secure, decentralized messaging!** 🔒🌐
