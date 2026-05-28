import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { playChime } from '../utils/audio';

const FinaleScreen: React.FC = () => {
  useEffect(() => {
    // Play a sequence of chimes to simulate soft music starting
    const timeouts = [
      setTimeout(() => playChime(), 500),
      setTimeout(() => playChime(), 2000),
      setTimeout(() => playChime(), 3500),
    ];
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      key="finale"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 3 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-40"
    >
      {/* Huge Cinematic Moon */}
      <motion.div
        initial={{ scale: 0.8, y: 100, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 0.15 }}
        transition={{ duration: 4, ease: "easeOut" }}
        className="absolute w-[800px] h-[800px] rounded-full bg-blue-100 blur-3xl pointer-events-none"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 5, ease: "easeOut", delay: 1 }}
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-transparent via-blue-50 to-white pointer-events-none mix-blend-overlay blur-md"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 mt-[-10%] px-4">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 2 }}
          className="flex flex-col items-center gap-4"
        >
          <h1 className="text-4xl md:text-7xl font-serif tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]">
            Good Night NONA
          </h1>
          <span className="text-3xl drop-shadow-[0_0_15px_rgba(248,113,113,0.8)] animate-pulse">❤️</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 4 }}
          className="text-lg md:text-xl font-light tracking-wide text-white/80 italic px-8"
        >
          Sleep peacefully, NONA… and dream beautifully.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 8 }}
          className="pt-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/30">
            You completed the dream.
          </span>
        </motion.div>
      </div>

      {/* Extra Finale Particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`finale-particle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
          initial={{
            opacity: 0,
            x: '50vw',
            y: '50vh',
            scale: 0
          }}
          animate={{
            opacity: [0, 0.8, 0],
            x: `${50 + (Math.random() - 0.5) * 100}vw`,
            y: `${50 + (Math.random() - 0.5) * 100}vh`,
            scale: [0, Math.random() * 2 + 1, 0]
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            delay: Math.random() * 2 + 2,
            repeat: Infinity,
            repeatDelay: Math.random() * 3
          }}
        />
      ))}
    </motion.div>
  );
};

export default FinaleScreen;
