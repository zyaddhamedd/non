import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { playSoftThud } from '../utils/audio';

interface StartScreenProps {
  onEnter: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onEnter }) => {
  const handleClick = () => {
    playSoftThud();
    onEnter();
  };

  return (
    <motion.div
      key="start"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
      className="absolute inset-0 flex flex-col items-center justify-center z-40"
    >
      <motion.button
        onClick={handleClick}
        className="group relative px-10 py-5 rounded-full glass-panel overflow-hidden transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-3 w-[85vw] max-w-sm shadow-xl"
        whileTap={{ scale: 0.95, boxShadow: '0 0 40px rgba(138, 92, 219, 0.6)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] transition-transform duration-1000 ease-in-out" />
        <span className="text-lg md:text-xl font-light tracking-wide text-white/90 transition-colors whitespace-nowrap">
          Tap to enter the dream, NONA
        </span>
        <Sparkles className="w-6 h-6 text-yellow-100/80 animate-pulse" />
      </motion.button>
    </motion.div>
  );
};

export default StartScreen;
