# 🎬 Watch Together - Real-Time Video Sharing Platform

A web application similar to w2g.tv that allows you to watch videos together in perfect sync with friends in real-time.

![Watch Together](https://img.shields.io/badge/Built%20with-React-61DAFB?style=for-the-badge&logo=react)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socket.io)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)

## ✨ Features

- 🎥 **Perfect Video Sync** - Watch videos in perfect synchronization with all participants
- 💬 **Live Chat** - Chat with friends while watching
- 🎮 **Shared Controls** - Host controls playback for everyone
- 🔗 **Easy Sharing** - Share room links instantly
- 🌐 **Multi-Platform Support** - YouTube, Vimeo, Dailymotion, SoundCloud, Twitch, and more
- 👥 **Unlimited Users** - No limit on room participants
- ⚡ **Real-Time** - Powered by Socket.IO for instant synchronization
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## 🚀 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Socket.IO Client** - Real-time communication
- **React Player** - Universal video player
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Socket.IO** - Real-time bidirectional communication
- **UUID** - Unique ID generation

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd music-sharing
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

## 🎮 Running the Application

You need to run both the server and client in separate terminals.

### Terminal 1: Start the Server

```bash
cd server
npm start
```

The server will start on `http://localhost:3001`

For development with auto-reload:
```bash
npm run dev
```

### Terminal 2: Start the Client

```bash
cd client
npm run dev
```

The client will start on `http://localhost:5173`

## 📖 How to Use

### Creating a Room

1. Open `http://localhost:5173` in your browser
2. Click **"Create Room"** button
3. You'll be redirected to a unique room URL
4. Share the room URL with friends

### Joining a Room

1. Click **"Join Room"** on the home page
2. Enter the room code (from the URL: `/room/[CODE]`)
3. Click **"Join"**

### Loading Videos

1. Paste a video URL in the input field (YouTube, Vimeo, etc.)
2. Click **"Load Video"**
3. The video will load for all participants

### Chatting

1. Set your username when prompted
2. Type your message in the chat input
3. Press Enter or click "Send"

### Playback Control

- **Host** controls play, pause, and seek
- All participants see the same video state in real-time
- Volume and fullscreen are controlled individually

## 🔧 Configuration

### Server Configuration

Edit `server/server.js` to change settings:

```javascript
const PORT = process.env.PORT || 3001; // Change port
```

### Client Configuration

Edit `client/src/hooks/useSocket.js` to change server URL:

```javascript
const SOCKET_URL = 'http://localhost:3001'; // Change to your server URL
```

For production, update the CORS settings in `server/server.js`:

```javascript
cors: {
  origin: "https://your-domain.com",
  methods: ["GET", "POST"]
}
```

## 📁 Project Structure

```
music-sharing/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── VideoPlayer.jsx
│   │   │   └── Chat.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Home.jsx
│   │   │   └── Room.jsx
│   │   ├── hooks/         # Custom React hooks
│   │   │   └── useSocket.js
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                # Node.js backend
    ├── server.js          # Main server file
    └── package.json
```

## 🎯 Key Features Explained

### Video Synchronization

The app uses Socket.IO to broadcast video state changes:
- Play/Pause events
- Seek events
- Playback rate changes
- URL updates

All clients receive these events and update their players accordingly.

### Room Management

- Rooms are created on-demand
- First user becomes the host
- If host leaves, a new host is automatically assigned
- Empty rooms are automatically deleted

### Chat System

- Messages are stored in server memory
- Last 100 messages are kept per room
- Usernames are stored in localStorage
- Real-time message delivery to all participants

## 🌐 Supported Video Platforms

- YouTube
- Vimeo
- Dailymotion
- SoundCloud
- Facebook
- Twitch
- Streamable
- Wistia
- Mixcloud
- And many more via React Player

## 🐛 Troubleshooting

### Server won't start
- Make sure port 3001 is not in use
- Check if all dependencies are installed: `npm install`

### Client won't connect to server
- Verify the server is running
- Check the `SOCKET_URL` in `useSocket.js` matches your server URL
- Check browser console for errors

### Videos won't load
- Verify the URL is from a supported platform
- Some videos may have embedding restrictions
- Check browser console for errors

### Chat messages not sending
- Make sure you've set a username
- Check your socket connection status
- Verify the server is running

## 🚀 Deployment

### Deploy Server (e.g., Heroku, Railway)

1. Update CORS origin in `server.js`
2. Deploy the `server` folder
3. Note the deployed server URL

### Deploy Client (e.g., Vercel, Netlify)

1. Update `SOCKET_URL` in `useSocket.js` with your server URL
2. Build the client: `npm run build`
3. Deploy the `dist` folder

## 🔐 Security Notes

- Add authentication for production use
- Implement rate limiting
- Add input validation and sanitization
- Use environment variables for configuration
- Enable HTTPS in production

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎉 Acknowledgments

- Inspired by [Watch2Gether](https://w2g.tv/)
- Built with amazing open-source libraries

## 📧 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Happy Watching Together! 🍿🎬**