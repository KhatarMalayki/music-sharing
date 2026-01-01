import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay, FaUsers, FaComments, FaArrowRight } from 'react-icons/fa';

function Home() {
  const [joiningRoom, setJoiningRoom] = useState(false);
  const [roomIdInput, setRoomIdInput] = useState('');
  const navigate = useNavigate();

  const handleCreateRoom = () => {
    // Generate random room ID or let server handle it
    const randomId = Math.random().toString(36).substring(2, 10);
    navigate(`/room/${randomId}`);
  };

  const handleJoinRoom = (e) => {
    e.preventDefault();
    if (roomIdInput.trim()) {
      navigate(`/room/${roomIdInput.trim()}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-6xl font-bold text-white mb-4">
            Watch <span className="text-yellow-300">Together</span>
          </h1>
          <p className="text-xl text-white/90 mb-2">
            Share videos and watch in perfect sync with friends
          </p>
          <p className="text-lg text-white/70">
            No registration required • Free forever
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-8 animate-fadeIn">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Create Room */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPlay className="text-white text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Start Watching
              </h2>
              <p className="text-gray-600 mb-6">
                Create a new room and invite your friends to watch together
              </p>
              <button
                onClick={handleCreateRoom}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto gap-2"
              >
                Create Room
                <FaArrowRight />
              </button>
            </div>

            {/* Join Room */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-white text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Join Room
              </h2>
              <p className="text-gray-600 mb-6">
                Enter a room code to join your friends
              </p>
              {!joiningRoom ? (
                <button
                  onClick={() => setJoiningRoom(true)}
                  className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center mx-auto gap-2"
                >
                  Join Room
                  <FaArrowRight />
                </button>
              ) : (
                <form onSubmit={handleJoinRoom} className="space-y-3">
                  <input
                    type="text"
                    value={roomIdInput}
                    onChange={(e) => setRoomIdInput(e.target.value)}
                    placeholder="Enter room code"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500 transition-colors"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-green-500 to-teal-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Join
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setJoiningRoom(false);
                        setRoomIdInput('');
                      }}
                      className="px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-100 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 animate-fadeIn">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FaPlay className="text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Perfect Sync</h3>
            <p className="text-white/80">
              Watch videos in perfect synchronization with all participants
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FaComments className="text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Live Chat</h3>
            <p className="text-white/80">
              Chat with friends while watching your favorite videos together
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <FaUsers className="text-2xl" />
            </div>
            <h3 className="text-xl font-bold mb-2">Unlimited Users</h3>
            <p className="text-white/80">
              Invite as many friends as you want to your watch party
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/60 text-sm">
          <p>Supports YouTube, Vimeo, Dailymotion, SoundCloud and more</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
