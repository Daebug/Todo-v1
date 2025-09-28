import React from 'react';
import { motion } from 'framer-motion';

const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: -100,
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.3
          }}
          animate={{ 
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth,
            rotate: 360
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear"
          }}
          className="absolute w-4 h-4 bg-pink-200/50 rounded-full"
        />
      ))}
    </div>
  );
};

export default BackgroundAnimation;