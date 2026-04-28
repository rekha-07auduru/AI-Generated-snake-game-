import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-void-black flex flex-col relative overflow-hidden">
      {/* Glitch Overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.03] bg-[url('https://media.giphy.com/media/oEI9uWU9H7Q1a/giphy.gif')] bg-repeat" />
      
      {/* Header */}
      <header className="p-6 flex justify-between items-center z-10 border-b-2 border-glitch-magenta/30 bg-black/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <Terminal className="text-glitch-magenta animate-pulse" />
          <h1 className="font-pixel text-sm md:text-lg tracking-tighter text-glitch-cyan glitch-text">
            NEON_VOID_V2.0.1
          </h1>
        </div>
        <div className="flex gap-6 text-glitch-magenta font-mono text-[10px] hidden sm:flex">
           <span className="flex items-center gap-2"><Activity size={14} /> SYS_STABLE</span>
           <span className="flex items-center gap-2"><Zap size={14} /> PWR_MAX</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 gap-8 z-10">
        <section id="game-section" className="w-full flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glitch-border p-1 bg-void-black"
          >
            <SnakeGame />
          </motion.div>
        </section>

        <section id="music-section" className="w-full flex justify-center items-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-md"
          >
            <MusicPlayer />
          </motion.div>
        </section>
      </main>

      {/* Footer / Data Feed */}
      <footer className="p-4 border-t-2 border-glitch-magenta/30 bg-black/80 z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center font-mono text-[10px] text-glitch-magenta/60 tracking-wider">
          <div className="flex items-center gap-4 mb-2 sm:mb-0">
             <span className="flex items-center gap-1 text-glitch-cyan">
               [ <div className="w-1 h-1 bg-glitch-magenta rounded-full animate-ping" /> ]
               ENCRYPTED_STREAM_ACTIVE
             </span>
             <span className="opacity-30">|</span>
             <span className="hover:text-glitch-cyan cursor-crosshair">NODE_ID: AIS_769340657663</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-glitch-cyan cursor-help underline decoration-dotted">PROTOC_HELP</span>
            <span className="glitch-text text-white">READY_FOR_INPUT...</span>
          </div>
        </div>
      </footer>

      {/* CRT Scanline Effect Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[100] bg-gradient-to-b from-transparent 50% to-black/5 bg-[length:100%_4px]" />
    </div>
  );
}
