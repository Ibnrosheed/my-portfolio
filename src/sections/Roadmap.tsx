import React, { useState } from 'react';
import { motion } from 'motion/react';
import { roadmapData } from '../data/portfolioData';
import { CheckCircle2, Flame, Lock, Compass, Eye, Server, Layers, Database } from 'lucide-react';

export const Roadmap: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'completed' | 'learning' | 'future'>('all');

  const filteredNodes = roadmapData.filter(node => {
    if (activeTab === 'all') return true;
    return node.status === activeTab;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          color: 'text-green-500 border-green-500/20 bg-green-500/5',
          label: 'Completed Mastery',
          icon: <CheckCircle2 size={14} className="text-green-500" />
        };
      case 'learning':
        return {
          color: 'text-blue-500 border-blue-500/20 bg-blue-500/5',
          label: 'Active Learning',
          icon: <Flame size={14} className="text-blue-500 animate-pulse" />
        };
      default:
        return {
          color: 'text-slate-400 border-slate-800 bg-slate-900/10 dark:text-slate-500',
          label: 'Future Expansion',
          icon: <Lock size={12} className="text-slate-500" />
        };
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend':
        return <Layers size={14} className="text-blue-400" />;
      case 'backend':
        return <Server size={14} className="text-indigo-400" />;
      case 'database':
        return <Database size={14} className="text-emerald-400" />;
      case 'devops':
        return <Compass size={14} className="text-purple-400" />;
      default:
        return <Eye size={14} className="text-slate-400" />;
    }
  };

  return (
    <section
      id="roadmap"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Roadmap
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Interactive Learning Roadmap
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            A real-time progression chart representing acquired knowledge, active framework studies, and planned system architectures.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {(['all', 'completed', 'learning', 'future'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 light:bg-slate-200/55'
              }`}
            >
              {tab === 'all' ? 'Full Roadmap' : tab}
            </button>
          ))}
        </div>

        {/* Connected Roadmap Node List */}
        <div className="relative border-l-2 border-slate-200 pl-6 md:pl-10 dark:border-slate-800 ml-4 md:ml-10">
          {filteredNodes.map((node, index) => {
            const config = getStatusConfig(node.status);
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="relative mb-8 last:mb-0"
              >
                {/* Visual Connector Dot */}
                <span className={`absolute -left-[35px] md:-left-[51px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full border bg-white dark:bg-slate-950 shadow-sm ${
                  node.status === 'completed'
                    ? 'border-green-500'
                    : node.status === 'learning'
                    ? 'border-blue-500 ring-2 ring-blue-500/20'
                    : 'border-slate-700'
                }`}>
                  {config.icon}
                </span>

                {/* Card Container */}
                <div className={`group rounded-2xl border p-4 shadow-2xl transition-all hover:scale-[1.01] hover:border-blue-500/20 dark:bg-slate-900/30 ${
                  node.status === 'completed'
                    ? 'border-green-500/10 dark:border-green-500/10 bg-green-500/2'
                    : node.status === 'learning'
                    ? 'border-blue-500/15 dark:border-blue-500/10 bg-blue-500/2'
                    : 'border-slate-200 dark:border-slate-800/85'
                }`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-950 text-slate-500">
                        {getCategoryIcon(node.category)}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-sans">
                          {node.title}
                        </h3>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                          {node.category}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[8px] font-extrabold tracking-wider uppercase ${config.color}`}>
                      {config.label}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
