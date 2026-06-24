import React, { useState } from 'react';
import { motion } from 'motion/react';
import { skillsData } from '../data/portfolioData';
import { DynamicIcon } from '../components/DynamicIcon';
import { Sparkles, Brain, Lock, Code } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Stacks' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'learning', label: 'Currently Learning' },
  { id: 'future', label: 'Future Interests' },
  { id: 'tools', label: 'Tools' }
];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsData.filter(skill => {
    if (activeCategory === 'all') return true;
    return skill.category === activeCategory;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend': return 'border-blue-500/20 text-blue-500 dark:text-blue-400 bg-blue-500/5';
      case 'backend': return 'border-indigo-500/20 text-indigo-500 dark:text-indigo-400 bg-indigo-500/5';
      case 'database': return 'border-emerald-500/20 text-emerald-500 dark:text-emerald-400 bg-emerald-500/5';
      case 'learning': return 'border-yellow-500/20 text-yellow-600 dark:text-yellow-400 bg-yellow-500/5';
      case 'future': return 'border-rose-500/20 text-rose-500 dark:text-rose-400 bg-rose-500/5';
      default: return 'border-slate-500/20 text-slate-500 dark:text-slate-400 bg-slate-500/5';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'frontend': return 'Frontend Core';
      case 'backend': return 'Backend Core';
      case 'database': return 'Database Core';
      case 'learning': return 'Currently Learning';
      case 'future': return 'Future Interest';
      case 'tools': return 'Dev Tools';
      default: return '';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' as const }
    }
  };

  return (
    <section
      id="skills"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            My Toolbox
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Technical Stacks & Skill Mastery
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            A fully transparent overview of my current capabilities, active studies, and target future technologies.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 light:bg-slate-200/55'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Legend Explainer Callout */}
        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 md:grid-cols-3 dark:border-slate-900 dark:bg-slate-950/20 light:bg-white light:border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
              <Code size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Core Expertise</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Stable production technologies.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
              <Brain size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans">Active Learning</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Actively coding and building portfolios.</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-500">
              <Lock size={16} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Future Interests</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Target architectural standards.</p>
            </div>
          </div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill, index) => {
            const isFuture = skill.category === 'future';
            const isLearning = skill.category === 'learning';

            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:scale-[1.02] hover:border-blue-500/30 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900/40"
              >
                {/* Accent tag */}
                <div className="absolute top-4 right-4">
                  <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase ${getCategoryColor(skill.category)}`}>
                    {isFuture ? (
                      <Lock size={8} className="mr-1" />
                    ) : isLearning ? (
                      <Brain size={8} className="mr-1 animate-pulse" />
                    ) : (
                      <Sparkles size={8} className="mr-1" />
                    )}
                    {getCategoryLabel(skill.category)}
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500 dark:bg-slate-950 dark:text-slate-400`}>
                    <DynamicIcon name={skill.iconName} size={22} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {skill.name}
                    </h3>

                    {/* Progress details */}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[10px] font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                        {isFuture ? 'Lock / Planned' : isLearning ? 'Study Progress' : 'Mastery'}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-blue-500 dark:text-blue-400">
                        {isFuture ? '0%' : `${skill.progress}%`}
                      </span>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="mt-1.5 h-[6px] w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: isFuture ? 0 : `${skill.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: index * 0.02 }}
                        className={`h-full rounded-full ${
                          isLearning 
                            ? 'bg-gradient-to-r from-yellow-500 to-amber-400' 
                            : 'bg-gradient-to-r from-blue-500 to-green-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
