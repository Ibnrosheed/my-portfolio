import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonialsData } from '../data/portfolioData';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Endorsements
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Peer & Client Feedback
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
        </div>

        {/* Testimonials Card Frame */}
        <div className="relative rounded-3xl border border-slate-200 bg-white p-8 md:p-12 shadow-sm dark:border-slate-800/85 dark:bg-slate-900/40 min-h-[300px] flex flex-col justify-between">
          
          {/* Quote Icon Backdrop */}
          <div className="absolute top-8 right-8 text-slate-100 dark:text-slate-900 pointer-events-none">
            <Quote size={80} className="opacity-40" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 flex flex-col"
            >
              {/* Testimonial Text */}
              <p className="text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300 italic font-sans">
                "{current.text}"
              </p>

              {/* Author Info */}
              <div className="mt-8 flex items-center space-x-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="h-12 w-12 rounded-full object-cover border border-slate-200 shadow-sm dark:border-slate-800"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {current.name}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {current.role}, <span className="text-blue-500 dark:text-blue-400">{current.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Actions & Pagination */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between dark:border-slate-800/40">
            {/* Dots */}
            <div className="flex space-x-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full cursor-pointer transition-all ${
                    activeIndex === idx
                      ? 'w-6 bg-blue-500'
                      : 'w-2 bg-slate-200 dark:bg-slate-800'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Nav Arrows */}
            <div className="flex space-x-3">
              <button
                onClick={handlePrev}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors dark:border-slate-850 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors dark:border-slate-850 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
