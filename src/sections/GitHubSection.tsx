import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { githubStatsData } from '../data/portfolioData';
import { Github, Star, GitFork, BookOpen, Users, FolderOpen, Activity, Terminal } from 'lucide-react';

export const GitHubSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pinned' | 'activity'>('pinned');

  // Generate realistic grid dates for a simulated GitHub contribution grid
  // 52 weeks x 7 days = 364 cells. We can show a compact visual calendar.
  const contributionGridColors = [
    'bg-slate-100 dark:bg-slate-850', // level 0
    'bg-green-500/20', // level 1
    'bg-green-500/40', // level 2
    'bg-green-500/70', // level 3
    'bg-green-500'     // level 4
  ];

  // Simulated contribution heat matrix
  const matrixCells = Array.from({ length: 112 }, (_, i) => {
    // Distribute levels, making some spots denser
    const densityVal = Math.sin(i * 0.1) * Math.cos(i * 0.05) + Math.random();
    if (densityVal < 0.2) return 0;
    if (densityVal < 0.6) return 1;
    if (densityVal < 1.0) return 2;
    if (densityVal < 1.4) return 3;
    return 4;
  });

  const recentCommitLogs = [
    { ref: 'feat(lib-mgr):', desc: 'implement JWT role authorization controls', time: '2 hours ago' },
    { ref: 'fix(ayoola):', desc: 'optimize core page loading and layout layout margins', time: '1 day ago' },
    { ref: 'docs(api-v1):', desc: 'update rate limiter and security header documentations', time: '3 days ago' },
    { ref: 'feat(roadmap):', desc: 'create responsive connected SVG node visualizer', time: '5 days ago' }
  ];

  return (
    <section
      id="github"
      className="relative bg-white px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Open Source
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            GitHub Insights & Statistics
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
        </div>

        {/* Profile Card & Stats Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-12">
          {/* Stats Profile Box */}
          <div className="md:col-span-1 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40 flex flex-col justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-slate-950 dark:text-slate-200 shadow-md">
                <Github size={30} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  @{githubStatsData.username}
                </h3>
                <span className="text-[10px] font-mono font-medium tracking-wide text-slate-400">
                  Full Stack Engineer
                </span>
              </div>
            </div>

            {/* Numerical details */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 dark:border-slate-850/60 text-center">
              <div>
                <span className="block text-xl font-extrabold text-blue-500 dark:text-blue-400">
                  {githubStatsData.repositories}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1 mt-1">
                  <FolderOpen size={10} /> Repos
                </span>
              </div>
              <div>
                <span className="block text-xl font-extrabold text-blue-500 dark:text-blue-400">
                  {githubStatsData.stars}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1 mt-1">
                  <Star size={10} /> Stars
                </span>
              </div>
            </div>

            {/* Followers / Following banner */}
            <div className="mt-4 flex items-center justify-center space-x-4 text-xs font-semibold text-slate-500 border-t border-slate-100 pt-4 dark:border-slate-850/60 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Users size={12} /> {githubStatsData.followers} Followers
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span>{githubStatsData.following} Following</span>
            </div>
          </div>

          {/* Languages Distribution Box */}
          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-5 flex items-center space-x-2">
              <Terminal size={16} className="text-blue-500" />
              <span>Top Language Metrics</span>
            </h3>

            {/* Bars container */}
            <div className="space-y-4">
              {githubStatsData.topLanguages.map((lang, idx) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                      <span className="text-slate-700 dark:text-slate-300">{lang.name}</span>
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{lang.percentage}%</span>
                  </div>
                  <div className="h-[6px] w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.05 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Simulated Heatmap Contribution Grid */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40 mb-12 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <Activity size={16} className="text-green-500" />
                <span>Contributions Calendar</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                Simulated database index tracking operations.
              </p>
            </div>
            {/* Counter Badge */}
            <span className="inline-flex rounded-full bg-green-500/10 border border-green-500/20 px-3 py-1 text-xs font-bold text-green-500 self-start sm:self-auto">
              {githubStatsData.contributionsThisYear} Commits This Year
            </span>
          </div>

          {/* Grid render */}
          <div className="overflow-x-auto">
            <div className="flex gap-1 py-2 min-w-[500px]">
              {/* Vertical grids representing weeks */}
              {Array.from({ length: 16 }).map((_, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1 flex-1">
                  {Array.from({ length: 7 }).map((_, dayIdx) => {
                    const cellIdx = weekIdx * 7 + dayIdx;
                    const colorLvl = matrixCells[cellIdx];
                    return (
                      <div
                        key={dayIdx}
                        className={`aspect-square rounded-xs ${contributionGridColors[colorLvl]}`}
                        title={`Simulated commit density: level ${colorLvl}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Legend */}
          <div className="mt-3 flex items-center justify-end space-x-1.5 text-[9px] font-semibold text-slate-400">
            <span>Less</span>
            {contributionGridColors.map((color, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-xs ${color}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="mb-6 flex space-x-4 border-b border-slate-100 dark:border-slate-850">
          <button
            onClick={() => setActiveTab('pinned')}
            className={`pb-3 text-xs font-bold tracking-wider cursor-pointer transition-colors relative ${
              activeTab === 'pinned'
                ? 'text-blue-500 dark:text-blue-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            Pinned Repositories
            {activeTab === 'pinned' && (
              <motion.span layoutId="githubTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`pb-3 text-xs font-bold tracking-wider cursor-pointer transition-colors relative ${
              activeTab === 'activity'
                ? 'text-blue-500 dark:text-blue-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            Recent Terminal Activity
            {activeTab === 'activity' && (
              <motion.span layoutId="githubTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500" />
            )}
          </button>
        </div>

        {/* Pinned Repos Grid */}
        <AnimatePresence mode="wait">
          {activeTab === 'pinned' ? (
            <motion.div
              key="pinned"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {githubStatsData.pinnedRepos.map(repo => (
                <a
                  href={repo.url}
                  key={repo.name}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-500/30 transition-all dark:border-slate-800/85 dark:bg-slate-900/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors font-sans">
                      <BookOpen size={14} className="text-slate-400" /> {repo.name}
                    </span>
                    <span className="rounded-full bg-slate-50 border border-slate-150 px-2 py-0.5 text-[8px] font-bold text-slate-500 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400">
                      Public
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {repo.description}
                  </p>

                  <div className="mt-5 flex items-center space-x-4 border-t border-slate-100 pt-4 dark:border-slate-850/60 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      {repo.language}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Star size={10} /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork size={10} /> {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="activity"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-slate-200 bg-slate-950 p-6 dark:border-slate-850 font-mono text-xs leading-relaxed text-slate-300"
            >
              <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                <span className="text-blue-400 font-bold">~/github-webhooks</span>
                <span className="text-slate-500 text-[10px]">WEB_LOG</span>
              </div>
              
              <div className="space-y-3">
                {recentCommitLogs.map((log, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                    <span className="text-green-400 flex-none">{log.ref}</span>
                    <span className="text-slate-300 flex-1">{log.desc}</span>
                    <span className="text-slate-500 text-[10px] flex-none sm:ml-auto">{log.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
