import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, GameStatus } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';
import { Database, Zap, Play } from 'lucide-react';

const getRandomPoint = (exclude: Point[]): Point => {
  let point: Point;
  do {
    point = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
  } while (exclude.some(p => p.x === point.x && p.y === point.y));
  return point;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE
      };

      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setStatus(GameStatus.GAME_OVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(getRandomPoint(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      const interval = setInterval(moveSnake, speed);
      return () => clearInterval(interval);
    }
  }, [status, moveSnake, speed]);

  const startGame = () => {
    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]);
    setDirection({ x: 0, y: -1 });
    setFood(getRandomPoint([{ x: 10, y: 10 }]));
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setStatus(GameStatus.PLAYING);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] items-end border-b border-glitch-magenta/20 pb-2">
        <div className="flex flex-col">
          <span className="text-glitch-cyan/50 font-mono text-[8px] uppercase tracking-widest">ARCHIVED_HIGH_SCORE</span>
          <span className="text-glitch-cyan font-pixel text-lg glitch-text leading-none">{Math.max(score, 0)}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-glitch-magenta/50 font-mono text-[8px] uppercase tracking-widest">CURRENT_DATA_LOAD</span>
          <span className="text-glitch-magenta font-pixel text-2xl pixel-shadow leading-none">{score}</span>
        </div>
      </div>

      <div 
        className="relative grid bg-void-black p-1 terminal-panel overflow-hidden"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(90vw, 400px)',
          aspectRatio: '1/1'
        }}
        id="game-board"
      >
        {/* Grid Overlay */}
        <div className="absolute inset-0 grid opacity-5 pointer-events-none" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-white" />
          ))}
        </div>

        {/* Snake Rendering */}
        {snake.map((p, i) => (
          <motion.div
            key={`${i}-${p.x}-${p.y}`}
            className={`absolute ${i === 0 ? 'bg-glitch-lime z-10' : 'bg-glitch-cyan opacity-80'}`}
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(p.x / GRID_SIZE) * 100}%`,
              top: `${(p.y / GRID_SIZE) * 100}%`,
              boxShadow: i === 0 ? '0 0 8px #00ff00' : 'none'
            }}
          />
        ))}

        {/* Food Rendering */}
        <motion.div
          animate={{
            scale: [1, 0.8, 1.2, 1],
            skew: [0, 10, -10, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 0.5
          }}
          className="absolute bg-glitch-magenta"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            boxShadow: '0 0 10px #ff00ff'
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {status !== GameStatus.PLAYING && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-sm"
            >
              {status === GameStatus.IDLE && (
                <div className="text-center p-6 space-y-8">
                  <v className="space-y-4">
                    <h2 className="font-pixel text-lg text-glitch-cyan glitch-text">DATA_RECOVERY_MODE</h2>
                    <p className="text-glitch-magenta font-terminal text-xl tracking-tight leading-none uppercase">
                      TRACE_THE_PACKETS.
                      <br />
                      AVOID_SELF_INTERSECTION.
                    </p>
                  </v>
                  <button 
                    onClick={startGame}
                    className="group relative flex items-center gap-4 bg-glitch-cyan px-8 py-3 text-black font-pixel text-xs hover:bg-glitch-magenta hover:text-white transition-all transform active:scale-95"
                    id="start-btn"
                  >
                    <Play fill="currentColor" size={14} />
                    INITIALIZING_RUN
                  </button>
                </div>
              )}

              {status === GameStatus.GAME_OVER && (
                <div className="text-center p-6 space-y-8">
                  <h2 className="font-pixel text-2xl text-glitch-magenta glitch-text animate-pulse">SYSTEM_FAILURE</h2>
                  <div className="space-y-2">
                    <p className="text-glitch-cyan/50 text-[10px] uppercase font-mono tracking-widest">FINAL_RECOVERY_SIZE</p>
                    <p className="text-white text-6xl font-pixel pixel-shadow">{score}</p>
                  </div>
                  <button 
                    onClick={startGame}
                    className="flex items-center gap-3 border-2 border-glitch-cyan text-glitch-cyan px-8 py-3 font-pixel text-[10px] hover:bg-white/10 transition-all"
                    id="retry-btn"
                  >
                    <Database size={16} />
                    RETRY_RECOVERY
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex gap-8 font-terminal text-xs tracking-widest opacity-50 uppercase">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-glitch-lime" />
            POINTER
         </div>
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-glitch-cyan" />
            BUFFER
         </div>
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-glitch-magenta" />
            RESOURCE
         </div>
      </div>
    </div>
  );
}
