import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store room data
const rooms = new Map();

// Room structure:
// {
//   id: string,
//   host: string (socket id),
//   users: Set of socket ids,
//   videoState: {
//     url: string,
//     playing: boolean,
//     currentTime: number,
//     playbackRate: number
//   },
//   messages: []
// }

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', rooms: rooms.size });
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Create a new room
  socket.on('create-room', (callback) => {
    const roomId = uuidv4().substring(0, 8);
    const room = {
      id: roomId,
      host: socket.id,
      users: new Set([socket.id]),
      videoState: {
        url: '',
        playing: false,
        currentTime: 0,
        playbackRate: 1
      },
      messages: []
    };

    rooms.set(roomId, room);
    socket.join(roomId);
    socket.roomId = roomId;

    console.log(`Room ${roomId} created by ${socket.id}`);

    callback({ success: true, roomId, isHost: true });
  });

  // Join existing room
  socket.on('join-room', (roomId, callback) => {
    const room = rooms.get(roomId);

    if (!room) {
      callback({ success: false, error: 'Room not found' });
      return;
    }

    room.users.add(socket.id);
    socket.join(roomId);
    socket.roomId = roomId;

    console.log(`User ${socket.id} joined room ${roomId}`);

    // Notify others in the room
    socket.to(roomId).emit('user-joined', {
      userId: socket.id,
      userCount: room.users.size
    });

    // Send current state to the new user
    callback({
      success: true,
      roomId,
      isHost: socket.id === room.host,
      videoState: room.videoState,
      messages: room.messages,
      userCount: room.users.size
    });
  });

  // Update video URL
  socket.on('update-video-url', (data) => {
    const { roomId, url } = data;
    const room = rooms.get(roomId);

    if (!room) return;

    room.videoState.url = url;
    room.videoState.currentTime = 0;
    room.videoState.playing = false;

    // Broadcast to all users in the room including sender
    io.to(roomId).emit('video-url-updated', { url });

    console.log(`Video URL updated in room ${roomId}: ${url}`);
  });

  // Play/Pause video
  socket.on('video-play-pause', (data) => {
    const { roomId, playing, currentTime } = data;
    const room = rooms.get(roomId);

    if (!room) return;

    room.videoState.playing = playing;
    room.videoState.currentTime = currentTime;

    // Broadcast to all other users in the room
    socket.to(roomId).emit('video-state-changed', {
      playing,
      currentTime,
      timestamp: Date.now()
    });

    console.log(`Video ${playing ? 'played' : 'paused'} in room ${roomId} at ${currentTime}s`);
  });

  // Seek video
  socket.on('video-seek', (data) => {
    const { roomId, currentTime } = data;
    const room = rooms.get(roomId);

    if (!room) return;

    room.videoState.currentTime = currentTime;

    // Broadcast to all other users in the room
    socket.to(roomId).emit('video-seeked', {
      currentTime,
      timestamp: Date.now()
    });

    console.log(`Video seeked in room ${roomId} to ${currentTime}s`);
  });

  // Playback rate change
  socket.on('video-playback-rate', (data) => {
    const { roomId, playbackRate } = data;
    const room = rooms.get(roomId);

    if (!room) return;

    room.videoState.playbackRate = playbackRate;

    // Broadcast to all other users in the room
    socket.to(roomId).emit('video-playback-rate-changed', { playbackRate });

    console.log(`Playback rate changed in room ${roomId} to ${playbackRate}x`);
  });

  // Send chat message
  socket.on('send-message', (data) => {
    const { roomId, message, username } = data;
    const room = rooms.get(roomId);

    if (!room) return;

    const messageData = {
      id: uuidv4(),
      userId: socket.id,
      username: username || `User ${socket.id.substring(0, 4)}`,
      message,
      timestamp: Date.now()
    };

    room.messages.push(messageData);

    // Keep only last 100 messages
    if (room.messages.length > 100) {
      room.messages.shift();
    }

    // Broadcast to all users in the room including sender
    io.to(roomId).emit('new-message', messageData);
  });

  // Request current video state (for sync)
  socket.on('request-sync', (roomId) => {
    const room = rooms.get(roomId);

    if (!room) return;

    socket.emit('video-state-changed', {
      playing: room.videoState.playing,
      currentTime: room.videoState.currentTime,
      timestamp: Date.now()
    });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    if (socket.roomId) {
      const room = rooms.get(socket.roomId);

      if (room) {
        room.users.delete(socket.id);

        // Notify others
        socket.to(socket.roomId).emit('user-left', {
          userId: socket.id,
          userCount: room.users.size
        });

        // If room is empty, delete it
        if (room.users.size === 0) {
          rooms.delete(socket.roomId);
          console.log(`Room ${socket.roomId} deleted (empty)`);
        }
        // If host left, assign new host
        else if (room.host === socket.id) {
          const newHost = Array.from(room.users)[0];
          room.host = newHost;
          io.to(socket.roomId).emit('new-host', { hostId: newHost });
          console.log(`New host assigned in room ${socket.roomId}: ${newHost}`);
        }
      }
    }
  });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
