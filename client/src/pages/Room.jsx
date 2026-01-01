import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaLink, FaCopy, FaCheck, FaHome, FaUsers, FaCircle } from 'react-icons/fa';
import useSocket from '../hooks/useSocket';
import VideoPlayer from '../components/VideoPlayer';
import Chat from '../components/Chat';

function Room() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { socket, isConnected } = useSocket();

  // Room state
  const [isInRoom, setIsInRoom] = useState(false);
  const [isHost, setIsHost] = useState(false);
  const [roomError, setRoomError] = useState('');

  // Video state
  const [videoUrl, setVideoUrl] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  // Chat state
  const [messages, setMessages] = useState([]);
  const [userCount, setUserCount] = useState(1);

  // UI state
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Prevent local updates from triggering sync
  const localUpdateRef = useRef(false);

  // Join/Create room on mount
  useEffect(() => {
    if (!socket || !isConnected) return;

    // Try to join existing room first
    socket.emit('join-room', roomId, (response) => {
      if (response.success) {
        console.log('Joined room:', roomId);
        setIsInRoom(true);
        setIsHost(response.isHost);
        setVideoUrl(response.videoState.url);
        setPlaying(response.videoState.playing);
        setCurrentTime(response.videoState.currentTime);
        setPlaybackRate(response.videoState.playbackRate);
        setMessages(response.messages || []);
        setUserCount(response.userCount);
      } else {
        // Room doesn't exist, create it
        socket.emit('create-room', (createResponse) => {
          if (createResponse.success && createResponse.roomId === roomId) {
            console.log('Created room:', roomId);
            setIsInRoom(true);
            setIsHost(true);
          } else {
            setRoomError('Failed to create room');
          }
        });
      }
    });
  }, [socket, isConnected, roomId]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    // Video URL updated
    socket.on('video-url-updated', ({ url }) => {
      console.log('Video URL updated:', url);
      setVideoUrl(url);
      setVideoUrlInput(url);
      setPlaying(false);
      setCurrentTime(0);
    });

    // Video state changed (play/pause)
    socket.on('video-state-changed', ({ playing: newPlaying, currentTime: newTime, timestamp }) => {
      if (localUpdateRef.current) {
        localUpdateRef.current = false;
        return;
      }

      console.log('Video state changed:', { playing: newPlaying, currentTime: newTime });
      setPlaying(newPlaying);
      setCurrentTime(newTime);
    });

    // Video seeked
    socket.on('video-seeked', ({ currentTime: newTime, timestamp }) => {
      if (localUpdateRef.current) {
        localUpdateRef.current = false;
        return;
      }

      console.log('Video seeked:', newTime);
      setCurrentTime(newTime);
    });

    // Playback rate changed
    socket.on('video-playback-rate-changed', ({ playbackRate: newRate }) => {
      console.log('Playback rate changed:', newRate);
      setPlaybackRate(newRate);
    });

    // New message
    socket.on('new-message', (messageData) => {
      setMessages((prev) => [...prev, messageData]);
    });

    // User joined
    socket.on('user-joined', ({ userId, userCount: newCount }) => {
      console.log('User joined:', userId);
      setUserCount(newCount);
    });

    // User left
    socket.on('user-left', ({ userId, userCount: newCount }) => {
      console.log('User left:', userId);
      setUserCount(newCount);
    });

    // New host assigned
    socket.on('new-host', ({ hostId }) => {
      console.log('New host:', hostId);
      if (socket.id === hostId) {
        setIsHost(true);
      }
    });

    // Cleanup
    return () => {
      socket.off('video-url-updated');
      socket.off('video-state-changed');
      socket.off('video-seeked');
      socket.off('video-playback-rate-changed');
      socket.off('new-message');
      socket.off('user-joined');
      socket.off('user-left');
      socket.off('new-host');
    };
  }, [socket]);

  // Handle video URL submission
  const handleVideoUrlSubmit = (e) => {
    e.preventDefault();
    if (videoUrlInput.trim() && socket) {
      socket.emit('update-video-url', {
        roomId,
        url: videoUrlInput.trim()
      });
    }
  };

  // Handle play
  const handlePlay = (time) => {
    if (!socket) return;
    localUpdateRef.current = true;
    setPlaying(true);
    socket.emit('video-play-pause', {
      roomId,
      playing: true,
      currentTime: time
    });
  };

  // Handle pause
  const handlePause = (time) => {
    if (!socket) return;
    localUpdateRef.current = true;
    setPlaying(false);
    socket.emit('video-play-pause', {
      roomId,
      playing: false,
      currentTime: time
    });
  };

  // Handle seek
  const handleSeek = (time) => {
    if (!socket) return;
    localUpdateRef.current = true;
    setCurrentTime(time);
    socket.emit('video-seek', {
      roomId,
      currentTime: time
    });
  };

  // Handle progress
  const handleProgress = (state) => {
    setCurrentTime(state.playedSeconds);
  };

  // Handle send message
  const handleSendMessage = (message, username) => {
    if (!socket) return;
    socket.emit('send-message', {
      roomId,
      message,
      username
    });
  };

  // Copy room link
  const handleCopyLink = () => {
    const roomLink = window.location.href;
    navigator.clipboard.writeText(roomLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Go back to home
  const handleGoHome = () => {
    navigate('/');
  };

  // Loading state
  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Connecting to server...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (roomError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Room Error</h2>
          <p className="text-gray-600 mb-6">{roomError}</p>
          <button
            onClick={handleGoHome}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Not in room yet
  if (!isInRoom) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Joining room...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-4 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left side */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleGoHome}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <FaHome className="text-xl" />
                <span className="font-semibold">Home</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <FaUsers className="text-blue-500" />
                <span className="font-semibold text-gray-800">{userCount} online</span>
              </div>
              {isHost && (
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  👑 Host
                </span>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
                <FaCircle className="text-green-500 text-xs animate-pulse-dot" />
                <span className="text-sm text-gray-600">Room:</span>
                <code className="font-mono font-bold text-gray-800">{roomId}</code>
              </div>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                {copied ? <FaCheck /> : <FaCopy />}
                {copied ? 'Copied!' : 'Share Link'}
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Video Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Video URL Input */}
            <div className="bg-white rounded-lg shadow-lg p-4 animate-fadeIn">
              <form onSubmit={handleVideoUrlSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  placeholder="Paste YouTube, Vimeo, or other video URL..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!videoUrlInput.trim()}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Load Video
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-2">
                Supports: YouTube, Vimeo, Dailymotion, SoundCloud, Twitch, and more
              </p>
            </div>

            {/* Video Player */}
            <div className="animate-fadeIn">
              <VideoPlayer
                url={videoUrl}
                playing={playing}
                currentTime={currentTime}
                playbackRate={playbackRate}
                onPlay={handlePlay}
                onPause={handlePause}
                onSeek={handleSeek}
                onProgress={handleProgress}
                isHost={isHost}
              />
            </div>

            {/* Video Info */}
            {videoUrl && (
              <div className="bg-white rounded-lg shadow-lg p-4 animate-fadeIn">
                <h3 className="font-bold text-gray-800 mb-2">Now Playing</h3>
                <p className="text-sm text-gray-600 break-all">{videoUrl}</p>
              </div>
            )}
          </div>

          {/* Chat Section */}
          <div className="lg:col-span-1 animate-fadeIn">
            <div className="sticky top-4" style={{ height: 'calc(100vh - 2rem)' }}>
              <Chat
                messages={messages}
                onSendMessage={handleSendMessage}
                userCount={userCount}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Room;
