# 🔧 Troubleshooting Guide

Common issues and solutions for Watch Together application.

---

## Table of Contents

1. [Installation Issues](#installation-issues)
2. [Connection Problems](#connection-problems)
3. [Video Playback Issues](#video-playback-issues)
4. [Chat Issues](#chat-issues)
5. [Performance Issues](#performance-issues)
6. [Browser-Specific Issues](#browser-specific-issues)
7. [Deployment Issues](#deployment-issues)
8. [Advanced Debugging](#advanced-debugging)

---

## Installation Issues

### npm install fails

**Error:**
```
npm ERR! code ENOENT
npm ERR! syscall open
npm ERR! path package.json
```

**Solution:**
```bash
# Make sure you're in the correct directory
cd server  # or cd client
npm install
```

---

### Port already in use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution 1: Kill the process**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill -9
```

**Solution 2: Change the port**
```javascript
// server/server.js
const PORT = process.env.PORT || 3002; // Change to different port
```

---

### Node version mismatch

**Error:**
```
The engine "node" is incompatible with this module
```

**Solution:**
```bash
# Check your Node version
node --version

# Install Node 16+ from https://nodejs.org/

# Or use nvm
nvm install 16
nvm use 16
```

---

## Connection Problems

### Client can't connect to server

**Symptoms:**
- "Connecting to server..." forever
- Socket connection timeout
- CORS errors in console

**Solution 1: Check if server is running**
```bash
# Test server health
curl http://localhost:3001/api/health

# Should return: {"status":"ok","rooms":0}
```

**Solution 2: Check Socket URL**
```javascript
// client/src/hooks/useSocket.js
const SOCKET_URL = 'http://localhost:3001'; // Verify this matches your server
```

**Solution 3: Check CORS settings**
```javascript
// server/server.js
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173", // Must match your client URL
    methods: ["GET", "POST"]
  }
});
```

**Solution 4: Check firewall**
- Allow port 3001 in firewall
- Disable antivirus temporarily to test
- Check Windows Defender settings

---

### Connection keeps dropping

**Symptoms:**
- Frequent disconnections
- "Reconnecting..." messages

**Solution 1: Increase timeout**
```javascript
// client/src/hooks/useSocket.js
socketRef.current = io(SOCKET_URL, {
  transports: ['websocket', 'polling'],
  reconnection: true,
  reconnectionAttempts: 10, // Increase from 5
  reconnectionDelay: 2000,   // Increase from 1000
  timeout: 20000             // Add timeout
});
```

**Solution 2: Check network stability**
```bash
# Ping test
ping google.com

# Check if network is stable
```

**Solution 3: Use polling fallback**
```javascript
// Force polling transport
socketRef.current = io(SOCKET_URL, {
  transports: ['polling', 'websocket'] // Try polling first
});
```

---

### CORS errors

**Error in browser console:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
```javascript
// server/server.js
import cors from 'cors';

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://yourdomain.com'
  ],
  credentials: true
}));

const io = new Server(httpServer, {
  cors: {
    origin: [
      'http://localhost:5173',
      'https://yourdomain.com'
    ],
    methods: ["GET", "POST"],
    credentials: true
  }
});
```

---

## Video Playback Issues

### Video won't load

**Symptoms:**
- Video player shows "No video loaded"
- Black screen with no video

**Solution 1: Check URL format**
```javascript
// Valid URLs:
// ✓ https://www.youtube.com/watch?v=VIDEO_ID
// ✓ https://youtu.be/VIDEO_ID
// ✓ https://vimeo.com/VIDEO_ID
// ✓ https://www.dailymotion.com/video/VIDEO_ID

// Invalid URLs:
// ✗ youtube.com/watch?v=VIDEO_ID (missing https://)
// ✗ https://www.youtube.com/shorts/VIDEO_ID (shorts not supported)
```

**Solution 2: Check video embedding permissions**
- Some videos have embedding disabled
- Try a different video to test
- Check video region restrictions

**Solution 3: Check React Player support**
```bash
# Update react-player to latest version
cd client
npm update react-player
```

---

### Video not syncing between users

**Symptoms:**
- One user's video plays while others are paused
- Seek position different for different users
- Lag between users

**Solution 1: Check socket connection**
```javascript
// In browser console
console.log('Socket connected:', socket.connected);
console.log('Socket ID:', socket.id);
```

**Solution 2: Check sync threshold**
```javascript
// client/src/components/VideoPlayer.jsx
// Reduce sync threshold
if (Math.abs(playerTime - currentTime) > 0.5) { // Changed from 1
  player.seekTo(currentTime, 'seconds');
}
```

**Solution 3: Force sync**
- Pause and play again
- Refresh the page
- Leave and rejoin the room

**Solution 4: Check network latency**
```bash
# Test latency to server
ping your-server-url.com
```

---

### Video stuttering or buffering

**Symptoms:**
- Video plays slowly
- Frequent buffering
- Lag in playback

**Solution 1: Check internet speed**
- Minimum 5 Mbps recommended
- Test at fast.com

**Solution 2: Lower video quality**
- On YouTube, click settings → Quality → Lower resolution
- Use 480p or 720p instead of 1080p

**Solution 3: Disable other bandwidth-heavy apps**
- Close downloads
- Pause other streams
- Check for background updates

**Solution 4: Use better video source**
- Try Vimeo instead of YouTube (sometimes faster)
- Use direct video links if available

---

### Autoplay blocked

**Error:**
```
DOMException: play() failed because the user didn't interact with the document first
```

**Solution:**
- Browser requires user interaction before playing
- Click the play button manually once
- This is a browser security feature and cannot be bypassed

---

## Chat Issues

### Messages not sending

**Symptoms:**
- Type message but nothing happens
- Message doesn't appear in chat

**Solution 1: Check username**
- Make sure username is set
- Try changing username

**Solution 2: Check socket connection**
```javascript
// In browser console
socket.emit('send-message', {
  roomId: 'test',
  message: 'test',
  username: 'Test User'
});
```

**Solution 3: Check message length**
- Maximum 500 characters
- Shorten your message

---

### Chat not showing messages from others

**Symptoms:**
- Can send messages
- Can't see messages from other users

**Solution:**
```javascript
// Check if socket listeners are registered
// In browser console
socket.listeners('new-message').length // Should be > 0
```

**Solution 2: Refresh the page**
- Socket listeners might not be registered
- Refresh and rejoin room

---

### Username not saving

**Symptoms:**
- Have to enter username every time
- Username resets

**Solution:**
```javascript
// Check localStorage
console.log(localStorage.getItem('username'));

// Manually set username
localStorage.setItem('username', 'YourName');
```

**Solution 2: Check browser settings**
- Enable cookies and local storage
- Check incognito/private mode (localStorage is cleared on exit)

---

## Performance Issues

### High CPU usage

**Symptoms:**
- Browser tab using 100% CPU
- Computer fan spinning loudly
- Browser becomes slow

**Solution 1: Pause video when not watching**
```javascript
// Video paused automatically reduces CPU usage
```

**Solution 2: Close other tabs**
- Each tab uses resources
- Close unnecessary tabs

**Solution 3: Update browser**
```bash
# Check browser version
# Update to latest version
```

**Solution 4: Disable browser extensions**
- Some extensions cause high CPU usage
- Test in incognito mode

---

### High memory usage

**Symptoms:**
- Browser uses lots of RAM
- Computer becomes slow
- Tab crashes

**Solution 1: Limit message history**
```javascript
// server/server.js
// Reduce from 100 to 50
if (room.messages.length > 50) {
  room.messages.shift();
}
```

**Solution 2: Clear browser cache**
```bash
# Chrome: Settings → Privacy → Clear browsing data
# Firefox: Settings → Privacy → Clear Data
```

**Solution 3: Restart browser**
- Close all tabs
- Restart browser
- Reopens your session

---

### Slow loading

**Symptoms:**
- App takes long to load
- Pages load slowly

**Solution 1: Check network speed**
```bash
# Test internet speed
# Minimum 2 Mbps recommended
```

**Solution 2: Build for production**
```bash
cd client
npm run build

# Serve production build
npm install -g serve
serve -s dist
```

**Solution 3: Enable caching**
```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          socket: ['socket.io-client']
        }
      }
    }
  }
});
```

---

## Browser-Specific Issues

### Safari Issues

**Issue: WebSocket not working**

**Solution:**
```javascript
// Use polling transport for Safari
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

socketRef.current = io(SOCKET_URL, {
  transports: isSafari ? ['polling'] : ['websocket', 'polling']
});
```

**Issue: Video autoplay blocked**
- Safari blocks autoplay more aggressively
- User must click play button manually

---

### Firefox Issues

**Issue: CORS errors**

**Solution:**
- Check Enhanced Tracking Protection settings
- Try Standard protection mode

---

### Mobile Browser Issues

**Issue: Video controls not working**

**Solution:**
```css
/* Increase touch target size */
.video-controls button {
  min-width: 44px;
  min-height: 44px;
}
```

**Issue: Chat keyboard covers input**

**Solution:**
```javascript
// Scroll to input when keyboard opens
inputRef.current?.scrollIntoView({ behavior: 'smooth' });
```

---

## Deployment Issues

### Build fails

**Error:**
```
npm run build fails with errors
```

**Solution 1: Check for syntax errors**
```bash
# Check for linting errors
npm run lint
```

**Solution 2: Clear cache and reinstall**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Solution 3: Check environment variables**
```bash
# Make sure all required env vars are set
echo $VITE_SOCKET_URL
```

---

### Production WebSocket fails

**Symptoms:**
- Works locally but not in production
- WSS connection refused

**Solution 1: Use HTTPS**
```javascript
// Must use wss:// with HTTPS
const SOCKET_URL = 'https://your-backend.com'; // Not http://
```

**Solution 2: Check SSL certificate**
```bash
# Test SSL
curl -v https://your-backend.com
```

**Solution 3: Configure reverse proxy**
```nginx
# Nginx configuration for WebSocket
location /socket.io/ {
    proxy_pass http://localhost:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
}
```

---

### Environment variables not working

**Symptoms:**
- Env vars are undefined in production

**Solution 1: Check platform-specific config**
```bash
# Vercel: Add env vars in dashboard
# Heroku: heroku config:set VAR=value
# Railway: Add in Variables tab
```

**Solution 2: Rebuild after adding env vars**
```bash
# Most platforms require rebuild
# after adding environment variables
```

**Solution 3: Use VITE_ prefix**
```bash
# Vite only exposes vars with VITE_ prefix
VITE_SOCKET_URL=https://api.example.com
```

---

## Advanced Debugging

### Enable Debug Mode

**Client-side debugging:**
```javascript
// In browser console
localStorage.debug = '*';
localStorage.debug = 'socket.io-client:*';
```

**Server-side debugging:**
```bash
# Run with debug flag
DEBUG=* npm start
DEBUG=socket.io:* npm start
```

---

### Network Inspection

**Chrome DevTools:**
1. Open DevTools (F12)
2. Go to Network tab
3. Filter by WS (WebSocket)
4. Click on connection to see messages

**Check Socket events:**
```javascript
// Log all incoming events
socket.onAny((event, ...args) => {
  console.log('Received:', event, args);
});

// Log all outgoing events
socket.onAnyOutgoing((event, ...args) => {
  console.log('Sent:', event, args);
});
```

---

### Check Server Logs

```bash
# PM2 logs
pm2 logs watch-together-server

# Heroku logs
heroku logs --tail

# Railway logs
railway logs
```

---

### Memory Leak Detection

```javascript
// Check for memory leaks
// Run this in browser console every few minutes
console.log('Heap size:', performance.memory.usedJSHeapSize / 1048576, 'MB');
```

---

### Performance Profiling

**Chrome DevTools:**
1. Performance tab
2. Click Record
3. Interact with app
4. Stop recording
5. Analyze flame chart

---

## Getting Help

If you're still experiencing issues:

1. **Check existing issues** on GitHub
2. **Search documentation** for similar problems
3. **Ask in Discussions** with detailed information
4. **Create an issue** with:
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/videos
   - Browser and OS info
   - Console errors
   - Network logs

### Information to Include

```
**Environment:**
- OS: Windows 10 / macOS 12 / Ubuntu 20.04
- Browser: Chrome 91 / Firefox 89 / Safari 14
- Node version: 16.14.0
- npm version: 8.3.0

**Error Message:**
```
Paste full error message here
```

**Steps to Reproduce:**
1. Open app
2. Create room
3. Click play
4. Error occurs

**Console Output:**
```
Paste relevant console output
```

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens
```

---

## Quick Fixes Checklist

- [ ] Restart server
- [ ] Restart client
- [ ] Clear browser cache
- [ ] Check console for errors
- [ ] Verify internet connection
- [ ] Update to latest version
- [ ] Try different browser
- [ ] Disable browser extensions
- [ ] Check firewall settings
- [ ] Restart computer

---

**Still having issues? Don't hesitate to ask for help! 🤝**