import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Moon, Heart } from 'lucide-react';
import { playChime, playSoftThud } from '../utils/audio';

interface DreamWorldProps {
  onComplete: () => void;
}

const MESSAGES = [
  "You made today brighter, NONA.",
  "The stars feel quieter without you.",
  "Tonight belongs to the moon… and you.",
  "Somewhere tonight, someone is smiling because of you.",
  "A little bit of magic, just for NONA.",
  "Don't overthink tonight, beautiful.",
  "Everything is exactly as it should be."
];

const DreamWorld: React.FC<DreamWorldProps> = ({ onComplete }) => {
  const [collectedStars, setCollectedStars] = useState<number[]>([]);
  const [activeMessage, setActiveMessage] = useState<string | null>(null);
  const [showAchievement, setShowAchievement] = useState(false);

  const handleStarClick = (id: number) => {
    if (collectedStars.includes(id)) return;
    
    playChime();
    const newCollected = [...collectedStars, id];
    setCollectedStars(newCollected);
    
    // Show achievement popup
    setShowAchievement(true);
    setTimeout(() => setShowAchievement(false), 2000);

    if (newCollected.length === 3) {
      setTimeout(() => {
        onComplete();
      }, 2500); // Wait a bit before transitioning
    }
  };

  const handleObjectClick = () => {
    playSoftThud();
    const randomMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    setActiveMessage(randomMsg);
    setTimeout(() => setActiveMessage(null), 3000);
  };

  // Define positions for our 3 collectible stars (adjusted for portrait mobile)
  const mainStars = [
    { id: 1, top: '25%', left: '20%', delay: 0 },
    { id: 2, top: '55%', left: '65%', delay: 0.5 },
    { id: 3, top: '40%', left: '75%', delay: 1 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(15px)', scale: 1.1 }}
      transition={{ duration: 2 }}
      className="absolute inset-0 z-30"
    >
      {/* Interactive Background Objects */}
      <motion.div
        className="absolute top-[12%] right-[15%] cursor-pointer text-blue-200/50 hover:text-blue-200 transition-colors duration-500 p-4 -m-4"
        onClick={handleObjectClick}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1, filter: "drop-shadow(0 0 20px rgba(191,219,254,0.8))" }}
        whileTap={{ scale: 0.95 }}
      >
        <Moon size={72} strokeWidth={1} />
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[10%] cursor-pointer text-pink-300/40 hover:text-pink-300 transition-colors duration-500 p-4 -m-4"
        onClick={handleObjectClick}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        whileHover={{ scale: 1.2, filter: "drop-shadow(0 0 20px rgba(249,168,212,0.8))" }}
        whileTap={{ scale: 0.95 }}
      >
        <Heart size={56} strokeWidth={1} />
      </motion.div>

      {/* Collectible Stars */}
      {mainStars.map((star) => {
        const isCollected = collectedStars.includes(star.id);
        return (
          <AnimatePresence key={star.id}>
            {!isCollected && (
              <motion.div
                className="absolute cursor-pointer text-yellow-100 drop-shadow-[0_0_15px_rgba(254,240,138,0.8)] p-4 -m-4"
                style={{ top: star.top, left: star.left }}
                onClick={() => handleStarClick(star.id)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                exit={{ opacity: 0, scale: 2, filter: "blur(10px)" }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: star.delay },
                  opacity: { duration: 1 },
                  scale: { duration: 1 }
                }}
                whileHover={{ scale: 1.3, rotate: 90 }}
                whileTap={{ scale: 1.5, rotate: 45 }}
              >
                <Star size={40} fill="currentColor" strokeWidth={0} />
              </motion.div>
            )}
          </AnimatePresence>
        );
      })}

      {/* Message Overlay */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="absolute top-[25%] left-1/2 glass-panel px-6 py-4 rounded-2xl text-white/90 font-light tracking-wide text-lg text-center w-[85vw] max-w-sm z-50 pointer-events-none"
          >
            {activeMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Popup */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="absolute bottom-16 left-1/2 glass-panel px-6 py-3 rounded-full flex items-center gap-3 text-white/80 text-sm md:text-base tracking-widest z-50 pointer-events-none whitespace-nowrap shadow-lg"
          >
            <Star size={16} className="text-yellow-200" fill="currentColor" />
            <span>A star for NONA ✨</span>
            <span className="ml-2 opacity-50 font-medium">{collectedStars.length}/3</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD (Star counter) */}
      <div className="absolute top-safe pt-8 right-safe pr-8 flex gap-3 opacity-60 z-40 pointer-events-none">
        {[1, 2, 3].map((i) => (
          <Star
            key={i}
            size={20}
            className={`transition-all duration-1000 ${
              collectedStars.length >= i ? 'text-yellow-200 scale-125 drop-shadow-[0_0_8px_rgba(254,240,138,1)]' : 'text-white/20'
            }`}
            fill={collectedStars.length >= i ? 'currentColor' : 'none'}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default DreamWorld;
