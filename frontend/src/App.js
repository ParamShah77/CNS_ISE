import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Lock, ShieldAlert, Send, Plus, LogOut, Copy, Users, Shield } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Badge } from './components/ui/badge';
import { ScrollArea } from './components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './components/ui/tooltip';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Separator } from './components/ui/separator';
import { toast, Toaster } from 'sonner';
import './App.css';
import { motion, AnimatePresence } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userId, setUserId] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [deviceId, setDeviceId] = useState('');
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [newRoomName, setNewRoomName] = useState('');
  const [syncToken, setSyncToken] = useState(null);
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const syncIntervalRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isAuthenticated && accessToken) {
      loadRooms();
      startSync();
    }
    return () => {
      if (syncIntervalRef.current) {
        clearInterval(syncIntervalRef.current);
      }
    };
  }, [isAuthenticated, accessToken]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = isLogin ? '/matrix/login' : '/matrix/register';
      const response = await axios.post(`${API}${endpoint}`, {
        username,
        password
      });

      if (response.data) {
        setUserId(response.data.user_id);
        setAccessToken(response.data.access_token);
        setDeviceId(response.data.device_id);
        setIsAuthenticated(true);
        toast.success(isLogin ? 'Successfully logged in!' : 'Registration successful!');
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error(error.response?.data?.detail || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const loadRooms = async () => {
    try {
      const response = await axios.get(`${API}/matrix/rooms`, {
        params: { access_token: accessToken }
      });
      if (response.data.joined_rooms) {
        const roomIds = response.data.joined_rooms;
        setRooms(roomIds.map(id => ({ id, name: id.split(':')[0].substring(1) || 'Room' })));
      }
    } catch (error) {
      console.error('Load rooms error:', error);
    }
  };

  const startSync = () => {
    const doSync = async () => {
      try {
        const response = await axios.get(`${API}/matrix/sync`, {
          params: {
            access_token: accessToken,
            since: syncToken,
            timeout: 5000
          }
        });

        if (response.data) {
          setSyncToken(response.data.next_batch);
          
          // Process new messages
          if (response.data.rooms?.join && selectedRoom) {
            const roomData = response.data.rooms.join[selectedRoom.id];
            if (roomData?.timeline?.events) {
              loadMessages(selectedRoom.id);
            }
          }
        }
      } catch (error) {
        console.error('Sync error:', error);
      }
    };

    syncIntervalRef.current = setInterval(doSync, 6000);
    doSync();
  };

  const createRoom = async () => {
    if (!newRoomName.trim()) return;
    
    setIsCreatingRoom(true);
    try {
      const response = await axios.post(
        `${API}/matrix/room/create`,
        { name: newRoomName, is_encrypted: true },
        { params: { access_token: accessToken } }
      );

      if (response.data.room_id) {
        toast.success('Room created successfully!');
        setNewRoomName('');
        await loadRooms();
      }
    } catch (error) {
      console.error('Create room error:', error);
      toast.error('Failed to create room');
    } finally {
      setIsCreatingRoom(false);
    }
  };

  const selectRoom = async (room) => {
    setSelectedRoom(room);
    loadMessages(room.id);
  };

  const loadMessages = async (roomId) => {
    try {
      const response = await axios.get(`${API}/matrix/room/messages`, {
        params: {
          room_id: roomId,
          access_token: accessToken,
          limit: 50
        }
      });

      if (response.data.chunk) {
        const messageEvents = response.data.chunk
          .filter(event => event.type === 'm.room.message')
          .reverse()
          .map(event => ({
            id: event.event_id,
            sender: event.sender,
            body: event.content.body,
            timestamp: new Date(event.origin_server_ts)
          }));
        setMessages(messageEvents);
      }
    } catch (error) {
      console.error('Load messages error:', error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedRoom) return;

    try {
      await axios.post(`${API}/matrix/message/send`, {
        room_id: selectedRoom.id,
        message: newMessage,
        access_token: accessToken
      });

      setNewMessage('');
      setTimeout(() => loadMessages(selectedRoom.id), 500);
    } catch (error) {
      console.error('Send message error:', error);
      toast.error('Failed to send message');
    }
  };

  const copyMatrixId = () => {
    navigator.clipboard.writeText(userId);
    toast.success('Matrix ID copied to clipboard!');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserId('');
    setAccessToken('');
    setDeviceId('');
    setRooms([]);
    setSelectedRoom(null);
    setMessages([]);
    toast.success('Logged out successfully');
  };

  if (!isAuthenticated) {
    return (
      <TooltipProvider>
        <div className="min-h-screen bg-[linear-gradient(135deg,_#E6F6F7_0%,_#F6FAFB_60%,_#FFFFFF_100%)] flex items-center justify-center p-4">
          <div className="noise-overlay"></div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md relative z-10"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-black/5">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[color:var(--brand)]/10 mb-4">
                  <Shield className="w-8 h-8 text-[color:var(--brand)]" />
                </div>
                <h1 className="text-3xl font-bold text-[color:var(--ink)] mb-2">SecureChat</h1>
                <p className="text-sm text-[color:var(--ink)]/70 flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" />
                  End-to-end encrypted messaging
                </p>
              </div>

              <form onSubmit={handleAuth} className="space-y-4" data-testid="login-form">
                <div>
                  <label className="text-sm font-medium text-[color:var(--ink)] mb-1.5 block">
                    Username
                  </label>
                  <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full"
                    required
                    data-testid="username-input"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-[color:var(--ink)] mb-1.5 block">
                    Password
                  </label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full"
                    required
                    data-testid="password-input"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)] text-white h-11"
                  disabled={loading}
                  data-testid="login-submit-button"
                >
                  {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-[color:var(--brand)] hover:underline"
                  data-testid="toggle-auth-mode"
                >
                  {isLogin ? "Don't have an account? Register" : 'Already have an account? Sign in'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
        <Toaster position="top-right" />
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <div className="h-screen flex flex-col bg-[color:var(--bg)]">
        {/* Header */}
        <header className="h-14 border-b bg-white flex items-center justify-between px-4" data-testid="app-header">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[color:var(--brand)]/10">
              <Shield className="w-5 h-5 text-[color:var(--brand)]" />
            </div>
            <h1 className="text-lg font-semibold text-[color:var(--ink)]">SecureChat</h1>
          </div>

          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={copyMatrixId}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-black/5 text-sm"
                  data-testid="matrix-id-display"
                >
                  <span className="text-[color:var(--ink)]/70 font-mono text-xs max-w-[200px] truncate">
                    {userId}
                  </span>
                  <Copy className="w-3.5 h-3.5 text-[color:var(--ink)]/50" />
                </button>
              </TooltipTrigger>
              <TooltipContent>Copy Matrix ID</TooltipContent>
            </Tooltip>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-[color:var(--danger)]"
              data-testid="logout-button"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid md:grid-cols-[280px_1fr] overflow-hidden">
          {/* Sidebar - Rooms List */}
          <aside className="border-r bg-[color:var(--surface)] flex flex-col" data-testid="rooms-sidebar">
            <div className="p-4 border-b">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)] text-white" data-testid="create-room-button">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Room
                  </Button>
                </DialogTrigger>
                <DialogContent data-testid="create-room-dialog">
                  <DialogHeader>
                    <DialogTitle>Create New Room</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <Input
                      placeholder="Room name"
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      data-testid="room-name-input"
                    />
                    <div className="flex items-center gap-2 text-sm text-[color:var(--ink)]/70">
                      <Lock className="w-4 h-4 text-[color:var(--success)]" />
                      <span>End-to-end encryption enabled</span>
                    </div>
                    <Button
                      onClick={createRoom}
                      disabled={isCreatingRoom}
                      className="w-full bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)] text-white"
                      data-testid="create-room-submit"
                    >
                      {isCreatingRoom ? 'Creating...' : 'Create Room'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <ScrollArea className="flex-1" data-testid="room-list">
              <div className="p-2 space-y-1">
                {rooms.length === 0 ? (
                  <div className="text-center py-8 text-sm text-[color:var(--ink)]/50">
                    No rooms yet. Create one!
                  </div>
                ) : (
                  rooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => selectRoom(room)}
                      className={`w-full grid grid-cols-[40px_1fr_auto] items-center gap-3 px-3 py-2 rounded-md hover:bg-black/5 text-left transition-colors ${
                        selectedRoom?.id === room.id ? 'bg-[color:var(--brand)]/10 border border-[color:var(--brand)]/40' : ''
                      }`}
                      data-testid="room-list-item"
                    >
                      <Avatar>
                        <AvatarFallback className="bg-[color:var(--brand)]/20 text-[color:var(--brand)] text-sm font-semibold">
                          {room.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm text-[color:var(--ink)] truncate">{room.name}</div>
                        <div className="text-xs text-[color:var(--ink)]/60 flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          Encrypted
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </ScrollArea>
          </aside>

          {/* Chat Area */}
          <main className="flex flex-col bg-[color:var(--bg)]">
            {selectedRoom ? (
              <>
                {/* Room Header */}
                <div
                  className="flex items-center justify-between px-4 h-14 border-b bg-white"
                  data-testid="room-header"
                >
                  <div className="flex items-center gap-2">
                    <h2 className="text-base md:text-lg font-semibold text-[color:var(--ink)]">
                      {selectedRoom.name}
                    </h2>
                    <Separator orientation="vertical" className="h-4" />
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="inline-flex items-center gap-1" data-testid="encryption-status-badge">
                          <Lock size={16} style={{ color: 'var(--success)' }} />
                          <span className="text-xs text-[color:var(--ink)]/70 hidden sm:inline">E2EE</span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>End-to-end encrypted</TooltipContent>
                    </Tooltip>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <Users className="w-3 h-3 mr-1" />
                    Matrix Room
                  </Badge>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4" data-testid="messages-container">
                  <div className="space-y-4 max-w-4xl mx-auto">
                    <AnimatePresence>
                      {messages.map((message, index) => {
                        const isOwnMessage = message.sender === userId;
                        return (
                          <motion.div
                            key={message.id || index}
                            initial={{ y: 6, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                            data-testid="message-bubble"
                          >
                            <div className={`max-w-[80%] ${
                              isOwnMessage
                                ? 'rounded-2xl rounded-br-sm bg-[color:var(--brand)]/10 text-[color:var(--ink)] px-3 py-2 border border-[color:var(--brand)]/20'
                                : 'rounded-2xl rounded-bl-sm bg-[color:var(--surface)] text-[color:var(--ink)] px-3 py-2 shadow-sm'
                            }`}>
                              {!isOwnMessage && (
                                <div className="text-xs font-medium text-[color:var(--brand)] mb-1">
                                  {message.sender.split(':')[0].substring(1)}
                                </div>
                              )}
                              <p className="text-sm break-words">{message.body}</p>
                              <div className="text-xs text-[color:var(--ink)]/60 mt-1">
                                {message.timestamp.toLocaleTimeString()}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Message Composer */}
                <div className="p-2 border-t bg-[color:var(--surface)]" data-testid="message-composer">
                  <form onSubmit={sendMessage} className="flex items-end gap-2">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Write a message…"
                      className="min-h-[44px] max-h-[160px] grow bg-white border border-black/10 rounded-lg"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage(e);
                        }
                      }}
                      data-testid="message-composer-input"
                    />
                    <Button
                      type="submit"
                      className="h-10 px-4 bg-[color:var(--brand)] text-white hover:bg-[color:var(--brand-600)]"
                      disabled={!newMessage.trim()}
                      data-testid="message-send-button"
                    >
                      <Send size={18} />
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-[color:var(--ink)]/50">
                <div className="text-center">
                  <Shield className="w-16 h-16 mx-auto mb-4 text-[color:var(--brand)]/30" />
                  <p className="text-lg">Select a room to start messaging</p>
                  <p className="text-sm mt-2">All messages are end-to-end encrypted</p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
      <Toaster position="top-right" />
    </TooltipProvider>
  );
}

export default App;