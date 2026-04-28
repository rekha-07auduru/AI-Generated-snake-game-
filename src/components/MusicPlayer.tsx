import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, AudioWaveform as Waveform, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="terminal-panel p-6 w-full flex flex-col gap-4 border-2 border-glitch-cyan shadow-lg relative overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Visualizer Decoration */}
      <div className="flex gap-1 h-8 items-end opacity-30 absolute top-2 right-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [10, 30, 5, 20, 10] : 4 }}
            transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
            className="w-1 bg-glitch-magenta"
          />
        ))}
      </div>

      <div className="flex items-center gap-6">
        <motion.div 
          key={currentTrack.id}
          animate={{ rotate: isPlaying ? [0, 1, -1, 0] : 0 }}
          transition={{ repeat: Infinity, duration: 0.2 }}
          className="w-16 h-16 border-2 border-glitch-magenta relative"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-glitch-cyan opacity-20 mix-blend-screen" />
        </motion.div>
        
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-1"
            >
              <h3 className="font-pixel text-[10px] text-white truncate glitch-text">{currentTrack.title}</h3>
              <p className="text-glitch-cyan font-terminal text-lg truncate tracking-tighter uppercase">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="text-glitch-magenta">
          <Waveform size={20} className={isPlaying ? "animate-spin" : ""} />
        </div>
      </div>

      {/* Progress Section */}
      <div className="space-y-2">
        <div className="flex justify-between font-terminal text-[10px] text-glitch-cyan/50">
           <span>00:SCAN:MODE</span>
           <span className="flex items-center gap-1"><Hash size={8} /> TRACK_ID_{currentTrack.id}</span>
        </div>
        <div className="w-full bg-white/5 h-2 border border-glitch-cyan/20 overflow-hidden relative">
          <motion.div 
            className="bg-glitch-cyan h-full relative z-10"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
          <div className="absolute inset-0 bg-white/5 bg-[length:4px_4px] bg-grid-white/[0.05]" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8 mx-auto">
          <button 
            onClick={handlePrevious}
            className="text-white hover:text-glitch-magenta transition-colors p-2 border border-transparent hover:border-glitch-magenta"
            id="prev-btn"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 border-2 border-glitch-cyan flex items-center justify-center text-glitch-cyan hover:bg-glitch-cyan hover:text-black transition-all pixel-shadow"
            id="play-pause-btn"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-white hover:text-glitch-magenta transition-colors p-2 border border-transparent hover:border-glitch-magenta"
            id="next-btn"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
