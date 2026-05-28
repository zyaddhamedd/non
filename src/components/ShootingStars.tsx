import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ShootingStars: React.FC = () => {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; delay: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStars((prev) => [
        ...prev.slice(-4), // keep a few
        {
          id: Date.now(),
          top: Math.random() * 50, // upper half
          left: Math.random() * 100,
          delay: Math.random() * 2,
        },
      ]);
    }, 3000); // every 3 seconds a new shooting star

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: '100px',
            transform: 'rotate(-45deg)',
          }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0],
            x: -300,
            y: 300,
          }}
          transition={{ duration: 1.5, delay: s.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
};

export default ShootingStars;
