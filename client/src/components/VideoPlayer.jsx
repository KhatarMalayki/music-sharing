import { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute, FaExpand, FaCompress } from 'react-icons/fa';

function VideoPlayer({
  url,
  onPlay,
  onPause,
  onSeek,
  onReady,
  onProgress,
  playing,
  currentTime,
  playbackRate = 1,
  isHost
}) {
  const playerRef = useRef(null);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);

  // Handle play/pause
  const handlePlayPause = () => {
    const player = playerRef.current;
    if (!player) return;

    const currentTimeValue = player.getCurrentTime();

    if (playing) {
      onPause && onPause(currentTimeValue);
    } else {
      onPlay && onPlay(currentTimeValue);
    }
  };

  // Handle progress update
  const handleProgress = (state) => {
    if (!seeking) {
      onProgress && onProgress(state);
    }
  };

  // Handle seek start
  const handleSeekMouseDown = () => {
    setSeeking(true);
  };

  // Handle seek change
  const handleSeekChange = (e) => {
    const newTime = parseFloat(e.target.value);
    if (playerRef.current) {
      playerRef.current.seekTo(newTime, 'seconds');
    }
  };

  // Handle seek end
  const handleSeekMouseUp = (e) => {
    setSeeking(false);
    const newTime = parseFloat(e.target.value);
    onSeek && onSeek(newTime);
  };

  // Handle volume change
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && muted) {
      setMuted(false);
    }
  };

  // Toggle mute
  const toggleMute = () => {
    setMuted(!muted);
  };

  // Handle duration
  const handleDuration = (duration) => {
    setDuration(duration);
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Format time
  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Sync player position when receiving updates from others
  useEffect(() => {
    if (playerRef.current && !seeking) {
      const player = playerRef.current;
      const playerTime = player.getCurrentTime();

      // Only sync if difference is significant (more than 1 second)
      if (Math.abs(playerTime - currentTime) > 1) {
        player.seekTo(currentTime, 'seconds');
      }
    }
  }, [currentTime, seeking]);

  return (
    <div ref={containerRef} className="relative bg-black rounded-lg overflow-hidden group">
      {/* Video Player */}
      <div className="relative aspect-video">
        <ReactPlayer
          ref={playerRef}
          url={url}
          playing={playing}
          volume={muted ? 0 : volume}
          playbackRate={playbackRate}
          onReady={onReady}
          onProgress={handleProgress}
          onDuration={handleDuration}
          width="100%"
          height="100%"
          config={{
            youtube: {
              playerVars: {
                showinfo: 1,
                controls: 0,
                modestbranding: 1
              }
            }
          }}
        />

        {/* No video placeholder */}
        {!url && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
            <div className="text-center text-white/60">
              <FaPlay className="text-6xl mx-auto mb-4" />
              <p className="text-xl">No video loaded</p>
              <p className="text-sm mt-2">Paste a video URL above to get started</p>
            </div>
          </div>
        )}
      </div>

      {/* Custom Controls */}
      {url && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {/* Progress Bar */}
          <div className="mb-3">
            <input
              ref={progressBarRef}
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onMouseDown={handleSeekMouseDown}
              onChange={handleSeekChange}
              onMouseUp={handleSeekMouseUp}
              onTouchStart={handleSeekMouseDown}
              onTouchEnd={handleSeekMouseUp}
              className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentTime / duration) * 100}%, rgba(255,255,255,0.3) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.3) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-white/80 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Play/Pause Button */}
              <button
                onClick={handlePlayPause}
                className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
              >
                {playing ? <FaPause className="text-lg" /> : <FaPlay className="text-lg ml-0.5" />}
              </button>

              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-blue-400 transition-colors"
                >
                  {muted || volume === 0 ? (
                    <FaVolumeMute className="text-xl" />
                  ) : (
                    <FaVolumeUp className="text-xl" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={muted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Playback Rate */}
              <div className="text-white text-sm bg-white/20 px-2 py-1 rounded">
                {playbackRate}x
              </div>
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center gap-3">
              {!isHost && (
                <span className="text-white/60 text-sm">
                  Host controls playback
                </span>
              )}

              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="text-white hover:text-blue-400 transition-colors"
              >
                {isFullscreen ? (
                  <FaCompress className="text-xl" />
                ) : (
                  <FaExpand className="text-xl" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading indicator */}
      {url && !playing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
            <FaPlay className="text-white text-4xl" />
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoPlayer;
