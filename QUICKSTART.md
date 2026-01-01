# ⚡ Quick Start Guide

Get Watch Together running in **5 minutes**!

---

## 🚀 Fast Setup

### 1️⃣ Prerequisites

Make sure you have:
- **Node.js 16+** installed ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)

### 2️⃣ Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3️⃣ Start the Application

**Option A: Automatic (Windows)**
```bash
# From project root
start.bat
```

**Option B: Manual**

Open **two terminals**:

**Terminal 1 - Server:**
```bash
cd server
npm start
```

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```

### 4️⃣ Open in Browser

Navigate to: **http://localhost:5173**

---

## 🎯 Quick Usage

### Creating a Room
1. Click **"Create Room"** button
2. You'll get a unique room URL
3. Share this URL with friends

### Joining a Room
1. Click **"Join Room"** button
2. Enter the room code
3. Click **"Join"**

### Loading Videos
1. Paste a video URL (YouTube, Vimeo, etc.)
2. Click **"Load Video"**
3. Video loads for everyone!

### Chatting
1. Set your username when prompted
2. Type your message
3. Press Enter or click Send

---

## ✅ Verification

Check if everything is working:

- [ ] Server running on port 3001
- [ ] Client running on port 5173
- [ ] Can create a room
- [ ] Can join a room
- [ ] Can load a video
- [ ] Can send chat messages
- [ ] Video syncs between tabs/users

---

## 🆘 Common Issues

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill -9
```

### Connection Failed
1. Check server is running
2. Verify URL in `client/src/hooks/useSocket.js`
3. Check firewall settings

### Video Won't Load
- Ensure HTTPS URL
- Check video embedding permissions
- Try a different video

---

## 🎓 Next Steps

- Read [Full Documentation](./README.md)
- Check [API Documentation](./API.md)
- Learn about [Deployment](./DEPLOYMENT.md)
- See [Troubleshooting Guide](./TROUBLESHOOTING.md)

---

## 📦 Supported Video Platforms

- ✅ YouTube
- ✅ Vimeo
- ✅ Dailymotion
- ✅ SoundCloud
- ✅ Twitch
- ✅ Facebook
- ✅ And many more!

---

## 🎉 That's It!

You're ready to watch videos together with friends!

**Need help?** Check the [troubleshooting guide](./TROUBLESHOOTING.md) or [open an issue](https://github.com/your-repo/issues).

---

**Happy Watching! 🍿**