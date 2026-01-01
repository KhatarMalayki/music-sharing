import { useState, useEffect, useRef } from 'react';
import { FaPaperPlane, FaComments } from 'react-icons/fa';

function Chat({ messages, onSendMessage, userCount }) {
  const [message, setMessage] = useState('');
  const [username, setUsername] = useState('');
  const [usernameSet, setUsernameSet] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load username from localStorage
  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      setUsername(savedUsername);
      setUsernameSet(true);
    }
  }, []);

  // Handle username submission
  const handleSetUsername = (e) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem('username', username.trim());
      setUsernameSet(true);
    }
  };

  // Handle message submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim(), username);
      setMessage('');
      inputRef.current?.focus();
    }
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Reset username
  const handleResetUsername = () => {
    setUsernameSet(false);
    setUsername('');
    localStorage.removeItem('username');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaComments className="text-xl" />
            <h3 className="font-bold text-lg">Live Chat</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-dot"></div>
              <span className="text-sm">{userCount} online</span>
            </div>
          </div>
        </div>
        {usernameSet && (
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm text-white/80">
              Chatting as: <span className="font-semibold">{username}</span>
            </span>
            <button
              onClick={handleResetUsername}
              className="text-xs text-white/80 hover:text-white underline"
            >
              Change
            </button>
          </div>
        )}
      </div>

      {/* Username Input */}
      {!usernameSet ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <form onSubmit={handleSetUsername} className="w-full max-w-sm">
            <div className="text-center mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaComments className="text-white text-2xl" />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">
                Join the Chat
              </h4>
              <p className="text-gray-600 text-sm">
                Choose a username to start chatting
              </p>
            </div>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors mb-3"
              autoFocus
              maxLength={20}
            />
            <button
              type="submit"
              disabled={!username.trim()}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Chatting
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">
                <FaComments className="text-4xl mx-auto mb-2 opacity-50" />
                <p>No messages yet</p>
                <p className="text-sm">Be the first to say hi! 👋</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white rounded-lg p-3 shadow-sm animate-fadeIn"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-semibold text-blue-600 text-sm">
                      {msg.username}
                    </span>
                    <span className="text-xs text-gray-400">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                  <p className="text-gray-800 break-words">{msg.message}</p>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                maxLength={500}
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <FaPaperPlane />
                Send
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-2">
              Press Enter to send • {message.length}/500
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default Chat;
