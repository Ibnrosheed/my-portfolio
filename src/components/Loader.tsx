import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Loader: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500); // Hold at 100 for a moment
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4; // Faster steps
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  const nameLetters = 'YUSUF OPEYEMI'.split('');

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="page-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0F172A] text-slate-100"
        >
          {/* Futuristic animated grids/blobs in background */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-[40%] -left-[20%] h-[80%] w-[80%] rounded-full bg-blue-500/10 blur-[120px]" />
            <div className="absolute -bottom-[40%] -right-[20%] h-[80%] w-[80%] rounded-full bg-green-500/10 blur-[120px]" />
          </div>

          <div className="relative flex flex-col items-center">
            {/* Logo placeholder */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-800/80 text-xl font-bold tracking-wider text-blue-400 shadow-lg shadow-blue-500/10"
            >
              YO
            </motion.div>

            {/* Letter animation */}
            <div className="flex space-x-1 sm:space-x-2">
              {nameLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: index * 0.05,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  className={`text-xl sm:text-3xl font-extrabold tracking-widest font-sans ${
                    letter === ' ' ? 'w-4' : 'text-slate-100'
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Custom status label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6 }}
              className="mt-4 font-mono text-xs tracking-widest text-slate-400"
            >
              INITIALIZING PORTFOLIO
            </motion.p>

            {/* Progress Bar Container */}
            <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-green-500"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            {/* Progress Count */}
            <motion.span
              className="mt-2 font-mono text-sm font-semibold text-blue-400"
              key={progress}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {Math.min(progress, 100)}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
