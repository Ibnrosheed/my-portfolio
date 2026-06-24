import React from 'react';
import { motion } from 'motion/react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, CheckSquare } from 'lucide-react';

export const Experience: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <section
      id="experience"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            My Journey
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl animate-fade-in font-sans">
            Professional Experience
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
        </div>

        {/* Timeline Core */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative border-l border-slate-200 pl-6 md:pl-8 dark:border-slate-800 ml-4 md:ml-6"
        >
          {experienceData.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Indicator Dot */}
              <span className="absolute -left-[35px] md:-left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-blue-500 bg-white text-blue-500 dark:bg-slate-950 shadow-sm">
                <Briefcase size={12} />
              </span>

              {/* Experience Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/30 transition-colors dark:border-slate-800/85 dark:bg-slate-900/40">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-blue-500 dark:text-blue-400">
                      {item.company}
                    </p>
                  </div>

                  {/* Period Badge */}
                  <div className="inline-flex items-center space-x-1.5 rounded-full bg-slate-50 border border-slate-150 px-3 py-1 text-xs font-semibold text-slate-500 w-fit dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400">
                    <Calendar size={12} />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Professional Outcomes List */}
                <div className="mt-5 space-y-3">
                  {item.description.map((desc, dIdx) => (
                    <div key={dIdx} className="flex items-start space-x-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="mt-0.5 text-blue-500 dark:text-blue-400 flex-none">
                        <CheckSquare size={14} />
                      </span>
                      <span>{desc}</span>
                    </div>
                  ))}
                </div>

                {/* Key technologies used indicator */}
                <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800/60">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Utilized Technologies & Protocols:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map(s => (
                      <span
                        key={s}
                        className="rounded-lg border border-slate-150 bg-slate-50/50 px-2.5 py-1 text-[9px] font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
