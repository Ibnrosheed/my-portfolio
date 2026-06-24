import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/50 bg-white/70 shadow-sm backdrop-blur-md transition-all hover:border-blue-500/50 hover:bg-slate-100 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-blue-500/50 dark:hover:bg-slate-800/80"
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0, scale: isDark ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute text-slate-800"
      >
        <Sun size={20} className="stroke-[2px]" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : -180, scale: isDark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute text-yellow-400"
      >
        <Moon size={20} className="fill-yellow-400/20 stroke-[2px]" />
      </motion.div>
    </button>
  );
};
