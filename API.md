# API Documentation

## Socket.IO Events

This document describes all the Socket.IO events used in the Watch Together application.

---

## Client → Server Events

### 1. `create-room`

Creates a new room and joins it.

**Parameters:** None

**Callback Response:**
```javascript
{
  success: boolean,
  roomId: string,
  isHost: boolean
}
```

**Example:**
```javascript
socket.emit('create-room', (response) => {
  console.log('Room created:', response.roomId);
});
```

---

### 2. `join-room`

Joins an existing room.

**Parameters:**
- `roomId` (string): The room ID to join

**Callback Response:**
```javascript
{
  success: boolean,
  roomId: string,
  isHost: boolean,
  videoState: {
    url: string,
    playing: boolean,
    currentTime: number,
    playbackRate: number
  },
  messages: Array<{
    id: string,
    userId: string,
    username: string,
    message: string,
    timestamp: number
  }>,
  userCount: number
}
```

**Example:**
```javascript
socket.emit('join-room', 'abc123', (response) => {
  if (response.success) {
    console.log('Joined room:', response.roomId);
    console.log('Current video:', response.videoState.url);
  } else {
    console.error('Failed to join:', response.error);
  }
});
```

---

### 3. `update-video-url`

Updates the video URL for all users in the room.

**Parameters:**
```javascript
{
  roomId: string,
  url: string
}
```

**Example:**
```javascript
socket.emit('update-video-url', {
  roomId: 'abc123',
  url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
});
```

---

### 4. `video-play-pause`

Plays or pauses the video for all users in the room.

**Parameters:**
```javascript
{
  roomId: string,
  playing: boolean,
  currentTime: number
}
```

**Example:**
```javascript
socket.emit('video-play-pause', {
  roomId: 'abc123',
  playing: true,
  currentTime: 45.5
});
```

---

### 5. `video-seek`

Seeks to a specific time in the video for all users.

**Parameters:**
```javascript
{
  roomId: string,
  currentTime: number
}
```

**Example:**
```javascript
socket.emit('video-seek', {
  roomId: 'abc123',
  currentTime: 120.0
});
```

---

### 6. `video-playback-rate`

Changes the playback speed for all users.

**Parameters:**
```javascript
{
  roomId: string,
  playbackRate: number  // 0.5, 1, 1.5, 2, etc.
}
```

**Example:**
```javascript
socket.emit('video-playback-rate', {
  roomId: 'abc123',
  playbackRate: 1.5
});
```

---

### 7. `send-message`

Sends a chat message to all users in the room.

**Parameters:**
```javascript
{
  roomId: string,
  message: string,
  username: string
}
```

**Example:**
```javascript
socket.emit('send-message', {
  roomId: 'abc123',
  message: 'Hello everyone!',
  username: 'John'
});
```

---

### 8. `request-sync`

Requests the current video state from the server.

**Parameters:**
- `roomId` (string): The room ID

**Example:**
```javascript
socket.emit('request-sync', 'abc123');
```

---

## Server → Client Events

### 1. `video-url-updated`

Broadcasted when the video URL changes.

**Payload:**
```javascript
{
  url: string
}
```

**Example:**
```javascript
socket.on('video-url-updated', ({ url }) => {
  console.log('New video URL:', url);
  // Update video player with new URL
});
```

---

### 2. `video-state-changed`

Broadcasted when video play/pause state changes.

**Payload:**
```javascript
{
  playing: boolean,
  currentTime: number,
  timestamp: number
}
```

**Example:**
```javascript
socket.on('video-state-changed', ({ playing, currentTime, timestamp }) => {
  console.log('Video', playing ? 'playing' : 'paused', 'at', currentTime);
  // Update video player state
});
```

---

### 3. `video-seeked`

Broadcasted when someone seeks the video.

**Payload:**
```javascript
{
  currentTime: number,
  timestamp: number
}
```

**Example:**
```javascript
socket.on('video-seeked', ({ currentTime, timestamp }) => {
  console.log('Video seeked to:', currentTime);
  // Seek video player to new time
});
```

---

### 4. `video-playback-rate-changed`

Broadcasted when playback speed changes.

**Payload:**
```javascript
{
  playbackRate: number
}
```

**Example:**
```javascript
socket.on('video-playback-rate-changed', ({ playbackRate }) => {
  console.log('Playback rate changed to:', playbackRate);
  // Update video player playback rate
});
```

---

### 5. `new-message`

Broadcasted when a new chat message is sent.

**Payload:**
```javascript
{
  id: string,
  userId: string,
  username: string,
  message: string,
  timestamp: number
}
```

**Example:**
```javascript
socket.on('new-message', (messageData) => {
  console.log(messageData.username + ':', messageData.message);
  // Add message to chat UI
});
```

---

### 6. `user-joined`

Broadcasted when a new user joins the room.

**Payload:**
```javascript
{
  userId: string,
  userCount: number
}
```

**Example:**
```javascript
socket.on('user-joined', ({ userId, userCount }) => {
  console.log('User joined:', userId);
  console.log('Total users:', userCount);
  // Update user count in UI
});
```

---

### 7. `user-left`

Broadcasted when a user leaves the room.

**Payload:**
```javascript
{
  userId: string,
  userCount: number
}
```

**Example:**
```javascript
socket.on('user-left', ({ userId, userCount }) => {
  console.log('User left:', userId);
  console.log('Total users:', userCount);
  // Update user count in UI
});
```

---

### 8. `new-host`

Broadcasted when a new host is assigned (usually when the current host leaves).

**Payload:**
```javascript
{
  hostId: string
}
```

**Example:**
```javascript
socket.on('new-host', ({ hostId }) => {
  console.log('New host assigned:', hostId);
  if (socket.id === hostId) {
    console.log('You are now the host!');
    // Update UI to show host controls
  }
});
```

---

## Connection Events

### 1. `connect`

Fired when the socket successfully connects to the server.

**Example:**
```javascript
socket.on('connect', () => {
  console.log('Connected to server with ID:', socket.id);
});
```

---

### 2. `disconnect`

Fired when the socket disconnects from the server.

**Parameters:**
- `reason` (string): The reason for disconnection

**Example:**
```javascript
socket.on('disconnect', (reason) => {
  console.log('Disconnected:', reason);
  // Show reconnection UI
});
```

---

### 3. `connect_error`

Fired when a connection error occurs.

**Parameters:**
- `error` (Error): The error object

**Example:**
```javascript
socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
  // Show error message to user
});
```

---

## REST API Endpoints

### GET `/api/health`

Health check endpoint.

**Response:**
```javascript
{
  status: "ok",
  rooms: number  // Number of active rooms
}
```

**Example:**
```bash
curl http://localhost:3001/api/health
```

---

## Data Structures

### Room Object
```javascript
{
  id: string,
  host: string,           // Socket ID of the host
  users: Set<string>,     // Set of user socket IDs
  videoState: {
    url: string,
    playing: boolean,
    currentTime: number,
    playbackRate: number
  },
  messages: Array<{
    id: string,
    userId: string,
    username: string,
    message: string,
    timestamp: number
  }>
}
```

### Message Object
```javascript
{
  id: string,            // UUID
  userId: string,        // Socket ID of sender
  username: string,      // Display name of sender
  message: string,       // Message content (max 500 chars)
  timestamp: number      // Unix timestamp in milliseconds
}
```

---

## Error Handling

All callback-based events return an error in the response if something goes wrong:

```javascript
{
  success: false,
  error: string  // Error message
}
```

**Common Error Messages:**
- `"Room not found"` - The specified room doesn't exist
- `"Failed to create room"` - Server couldn't create the room
- `"Invalid parameters"` - Required parameters are missing or invalid

---

## Best Practices

### 1. Connection Management
```javascript
// Always check if socket is connected before emitting
if (socket && socket.connected) {
  socket.emit('send-message', data);
}
```

### 2. Preventing Echo
```javascript
// Use a flag to prevent local updates from triggering sync
const localUpdateRef = useRef(false);

const handlePlay = () => {
  localUpdateRef.current = true;
  socket.emit('video-play-pause', data);
};

socket.on('video-state-changed', (data) => {
  if (localUpdateRef.current) {
    localUpdateRef.current = false;
    return;
  }
  // Apply changes
});
```

### 3. Sync Threshold
```javascript
// Only sync if difference is significant (> 1 second)
if (Math.abs(playerTime - serverTime) > 1) {
  player.seekTo(serverTime);
}
```

### 4. Rate Limiting
Consider implementing rate limiting for:
- Message sending (e.g., max 5 messages per second)
- Video URL changes (e.g., max 10 per minute)
- Seek events (e.g., max 20 per minute)

---

## Example: Complete Room Flow

```javascript
// 1. Connect to server
const socket = io('http://localhost:3001');

// 2. Wait for connection
socket.on('connect', () => {
  console.log('Connected!');
  
  // 3. Create or join room
  socket.emit('create-room', (response) => {
    if (response.success) {
      const { roomId, isHost } = response;
      
      // 4. Set up event listeners
      socket.on('video-url-updated', ({ url }) => {
        player.load(url);
      });
      
      socket.on('video-state-changed', ({ playing, currentTime }) => {
        if (playing) {
          player.play();
        } else {
          player.pause();
        }
        player.seekTo(currentTime);
      });
      
      socket.on('new-message', (msg) => {
        addMessageToChat(msg);
      });
      
      // 5. Load a video
      socket.emit('update-video-url', {
        roomId,
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
      });
      
      // 6. Send a message
      socket.emit('send-message', {
        roomId,
        message: 'Hello everyone!',
        username: 'John'
      });
    }
  });
});

// 7. Handle disconnection
socket.on('disconnect', () => {
  console.log('Disconnected from server');
});
```

---

## Testing with Socket.IO Client

You can test the API using the Socket.IO client library or browser console:

```javascript
// In browser console
const socket = io('http://localhost:3001');

socket.on('connect', () => {
  socket.emit('create-room', (res) => console.log('Room:', res));
});
```

---

## Rate Limits & Constraints

- **Messages per room**: Last 100 messages are kept
- **Maximum message length**: 500 characters
- **Maximum username length**: 20 characters
- **Room cleanup**: Empty rooms are deleted immediately
- **Reconnection attempts**: 5 attempts with 1 second delay

---

## Security Considerations

1. **Input Validation**: Always validate and sanitize user input
2. **Rate Limiting**: Implement rate limiting for all events
3. **Authentication**: Add authentication for production use
4. **CORS**: Configure CORS properly for production
5. **XSS Prevention**: Sanitize chat messages and usernames
6. **Message Length**: Enforce maximum message lengths

---

For more information or support, please open an issue on GitHub.