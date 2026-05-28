import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Particles from './components/Particles';
import ShootingStars from './components/ShootingStars';
import StartScreen from './components/StartScreen';
import DreamWorld from './components/DreamWorld';
import FinaleScreen from './components/FinaleScreen';

export type GameState = 'loading' | 'start' | 'world' | 'finale';

function App() {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      // Basic check for mobile portrait constraints
      const isPortrait = window.innerHeight > window.innerWidth;
      const isSmallScreen = window.innerWidth <= 768;
      setIsMobile(isSmallScreen && isPortrait);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    // Fake loading screen for premium feel
    const timer = setTimeout(() => {
      setGameState('start');
    }, 2500);
    return () => clearTimeout(timer);
  }, [isMobile]);

  if (!isMobile) {
    return (
      <div className="w-full h-[100dvh] bg-[#0b0f19] flex flex-col items-center justify-center p-8 text-center dream-gradient font-sans">
        <Particles />
        <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white/90 z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          This dream is made for phones only ✨📱
        </h1>
        <p className="mt-4 text-white/50 text-sm tracking-widest uppercase z-10">
          Please open on a mobile device in portrait mode.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] bg-[#0b0f19] overflow-hidden dream-gradient text-[#e2d9f3] font-sans selection:bg-[#3f2b5c]">
      <Particles />
      <ShootingStars />
      
      <AnimatePresence mode="wait">
        {gameState === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-50"
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-sm md:text-base tracking-[0.2em] font-light text-white/80 text-center px-6 leading-relaxed"
            >
              A little dream world made for NONA.
            </motion.div>
            <div className="mt-6 w-48 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
            </div>
          </motion.div>
        )}

        {gameState === 'start' && (
          <StartScreen key="start" onEnter={() => setGameState('world')} />
        )}

        {gameState === 'world' && (
          <DreamWorld key="world" onComplete={() => setGameState('finale')} />
        )}

        {gameState === 'finale' && (
          <FinaleScreen key="finale" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
