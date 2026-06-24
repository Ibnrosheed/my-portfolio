import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { Github, ExternalLink, Filter, FolderKanban, BookOpen, Layers, Terminal, Sparkles, X, ShieldAlert, Check } from 'lucide-react';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'fullstack' | 'frontend' | 'backend'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projectsData.filter(proj => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  // Gorgeous Interactive CSS Mockups representing screenshots
  const renderProjectMockup = (image: string) => {
    switch (image) {
      case 'library':
        return (
          <div className="relative h-full w-full bg-slate-900 flex flex-col justify-between p-4 font-mono text-[9px] text-slate-300">
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-blue-400 font-bold flex items-center gap-1">
                <BookOpen size={10} /> LIB_MGR v1.0
              </span>
              <span className="text-yellow-500 bg-yellow-500/10 px-1 rounded text-[8px] flex items-center gap-0.5">
                <ShieldAlert size={8} /> ADMIN MODE
              </span>
            </div>
            {/* Catalog Grid */}
            <div className="grid grid-cols-2 gap-2 my-2">
              <div className="bg-slate-850 p-1.5 rounded border border-slate-800 flex flex-col justify-between">
                <span className="font-sans font-bold text-slate-200">The MERN Stack</span>
                <span className="text-[7px] text-slate-500">Issued to: Opeyemi</span>
                <span className="mt-1 text-[7px] bg-green-500/20 text-green-400 px-1 py-0.5 rounded w-fit">RETURNED</span>
              </div>
              <div className="bg-slate-850 p-1.5 rounded border border-slate-800 flex flex-col justify-between">
                <span className="font-sans font-bold text-slate-200">Express Architectures</span>
                <span className="text-[7px] text-slate-500">Available copies: 4</span>
                <span className="mt-1 text-[7px] bg-blue-500/20 text-blue-400 px-1 py-0.5 rounded w-fit">RESERVE</span>
              </div>
            </div>
            {/* Input Simulator */}
            <div className="border border-slate-800 bg-slate-950 p-1 rounded text-[7px] text-slate-500">
              $ curl -X GET "/api/books?available=true" -H "Authorization: Bearer jwt_token"
            </div>
          </div>
        );
      case 'ayoola':
        return (
          <div className="relative h-full w-full bg-indigo-950 flex flex-col justify-between p-4 text-slate-200">
            <div className="flex items-center justify-between border-b border-indigo-900 pb-1.5">
              <span className="text-xs font-bold tracking-wider text-emerald-400 font-sans">AYOOLA ENT.</span>
              <div className="flex space-x-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400/40" />
              </div>
            </div>
            {/* Visual SaaS Layout Mockup */}
            <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
              <span className="text-[10px] font-sans font-bold tracking-tight text-slate-100">Premium Operations Solutions</span>
              <span className="text-[7px] font-sans text-slate-400 mt-1 max-w-[150px]">Scaling businesses through robust engineering models.</span>
              <button className="mt-2 text-[6px] font-sans font-bold bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full hover:opacity-90">
                GET STARTED
              </button>
            </div>
            {/* Dashboard Mini-Grid */}
            <div className="grid grid-cols-3 gap-1 text-[6px] font-mono">
              <div className="bg-indigo-900/60 p-1 rounded text-center">Inquiries: 48</div>
              <div className="bg-indigo-900/60 p-1 rounded text-center">Growth: +24%</div>
              <div className="bg-indigo-900/60 p-1 rounded text-center text-emerald-400">Status: OK</div>
            </div>
          </div>
        );
      case 'task_api':
        return (
          <div className="relative h-full w-full bg-slate-950 flex flex-col justify-between p-4 font-mono text-[9px] text-emerald-400">
            <div className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-blue-400 font-bold flex items-center gap-1">
                <Terminal size={10} /> TASK_API v1.4
              </span>
              <span className="text-slate-500 text-[8px]">PORT: 8080</span>
            </div>
            {/* Endpoints representation */}
            <div className="space-y-1.5 my-2">
              <div className="flex items-center gap-2">
                <span className="bg-green-500/20 text-green-400 px-1 py-0.2 rounded text-[7px] font-bold">GET</span>
                <span className="text-slate-400 text-[8px] font-medium">/api/v1/tasks</span>
                <span className="text-slate-600 text-[7px] ml-auto">200 OK</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-blue-500/20 text-blue-400 px-1 py-0.2 rounded text-[7px] font-bold">POST</span>
                <span className="text-slate-400 text-[8px] font-medium">/api/v1/tasks/create</span>
                <span className="text-slate-600 text-[7px] ml-auto">201 Created</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-500/20 text-amber-400 px-1 py-0.2 rounded text-[7px] font-bold">PUT</span>
                <span className="text-slate-400 text-[8px] font-medium">/api/v1/tasks/:id</span>
                <span className="text-slate-600 text-[7px] ml-auto">200 OK</span>
              </div>
            </div>
            {/* JSON Response simulator */}
            <div className="bg-slate-900/50 p-1 rounded text-[7px] text-slate-500 border border-slate-900">
              &#123; "success": true, "data": [ ... ] &#125;
            </div>
          </div>
        );
      case 'portfolio':
        return (
          <div className="relative h-full w-full bg-[#0F172A] flex flex-col justify-between p-4 text-slate-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="text-[9px] font-bold tracking-wider text-blue-400 font-sans">YUSUF.DEV</span>
              <div className="h-2 w-2 rounded-full bg-green-500" />
            </div>
            {/* Visual layout mock */}
            <div className="my-auto flex flex-col items-center justify-center text-center">
              <span className="text-[12px] font-sans font-extrabold text-white">YUSUF OPEYEMI</span>
              <span className="text-[7px] font-sans text-slate-500 uppercase tracking-widest mt-0.5">Full Stack Web Developer</span>
              {/* Dynamic SVG Nodes */}
              <div className="mt-2 flex space-x-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              </div>
            </div>
            {/* Custom Footer */}
            <div className="flex justify-between items-center text-[6px] text-slate-600">
              <span>MADE WITH REACT 19</span>
              <span>© 2026</span>
            </div>
          </div>
        );
      case 'school_portal':
        return (
          <div className="relative h-full w-full bg-slate-900 flex flex-col justify-between p-4 font-mono text-[9px] text-slate-300">
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Terminal size={10} /> CAMPUS_PORTAL v2.1
              </span>
              <span className="text-green-500 bg-green-500/10 px-1 rounded text-[8px] flex items-center gap-0.5">
                <Check size={8} /> DB CONNECTED
              </span>
            </div>
            {/* Student Records Grid */}
            <div className="my-2 space-y-1 text-slate-400">
              <div className="flex justify-between bg-slate-950 p-1 rounded border border-slate-850">
                <span>Student ID: CSC/2018/042</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
              <div className="flex justify-between bg-slate-950 p-1 rounded border border-slate-850">
                <span>Result Upload: CSC 401</span>
                <span className="text-blue-400">A (EXCELLENT)</span>
              </div>
            </div>
            {/* PHP Server Info */}
            <div className="border border-slate-800 bg-slate-950 p-1 rounded text-[7px] text-slate-500">
              &lt;?php echo "Secure session initialized"; ?&gt;
            </div>
          </div>
        );
      case 'ecommerce':
        return (
          <div className="relative h-full w-full bg-blue-950 flex flex-col justify-between p-4 text-slate-200">
            <div className="flex items-center justify-between border-b border-blue-900 pb-1.5">
              <span className="text-xs font-bold tracking-wider text-amber-400 font-sans">LARAVEL_SHOP</span>
              <span className="text-[7px] bg-emerald-500/10 text-emerald-400 px-1 rounded">HTTPS</span>
            </div>
            {/* Product Cards Layout */}
            <div className="grid grid-cols-2 gap-1.5 my-1.5">
              <div className="bg-blue-900/40 p-1 rounded border border-blue-800/50 flex flex-col justify-between">
                <span className="text-[7px] font-sans font-bold">Web Hosting Plan</span>
                <span className="text-[6px] text-amber-400">$12.99 / mo</span>
              </div>
              <div className="bg-blue-900/40 p-1 rounded border border-blue-800/50 flex flex-col justify-between">
                <span className="text-[7px] font-sans font-bold">Developer Toolset</span>
                <span className="text-[6px] text-amber-400">$45.00 / ea</span>
              </div>
            </div>
            {/* Laravel Route Simulator */}
            <div className="bg-blue-950/80 p-1 rounded text-[7px] text-blue-300 font-mono border border-blue-900">
              Route::post('/checkout', [CartController::class, 'pay']);
            </div>
          </div>
        );
      default:
        return (
          <div className="flex h-full w-full items-center justify-center bg-slate-900 text-slate-500">
            <FolderKanban size={32} />
          </div>
        );
    }
  };

  return (
    <section
      id="projects"
      className="relative bg-slate-50 px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            My Portfolio
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Recent Projects & Cases
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            Each project is built with architectural discipline, clean MongoDB schemas, and highly responsive rendering components.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {(['all', 'fullstack', 'frontend', 'backend'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 light:bg-slate-200/55'
              }`}
            >
              {cat === 'all' ? 'All Work' : cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Project Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(proj => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-blue-500/30 hover:shadow-md transition-all dark:border-slate-800/85 dark:bg-slate-900/40"
              >
                {/* Visual Mockup Stage */}
                <div className="relative h-48 w-full border-b border-slate-100 overflow-hidden dark:border-slate-800/60">
                  {renderProjectMockup(proj.image)}
                  
                  {/* Hover visual details backdrop */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center space-x-3 backdrop-blur-xs">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold text-xs tracking-wide px-4 py-2 hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
                    >
                      Read Details
                    </button>
                  </div>

                  {proj.featured && (
                    <span className="absolute top-4 left-4 inline-flex items-center rounded-md bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 text-[9px] font-bold tracking-widest text-blue-500 uppercase backdrop-blur-sm dark:bg-blue-400/10 dark:text-blue-400">
                      <Sparkles size={8} className="mr-1 animate-pulse" /> FEATURED
                    </span>
                  )}
                </div>

                {/* Info Block */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {proj.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {proj.tags.map(t => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* CTA link triggers */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/40">
                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="text-xs font-semibold text-blue-500 hover:text-blue-600 dark:text-blue-400 cursor-pointer"
                      >
                        Deep Case Study &rarr;
                      </button>

                      <div className="flex items-center space-x-3">
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-blue-500 transition-colors p-1"
                          aria-label="GitHub Repository"
                        >
                          <Github size={18} />
                        </a>
                        <a
                          href={proj.liveUrl}
                          className="text-slate-400 hover:text-blue-500 transition-colors p-1"
                          aria-label="Live Demo Link"
                        >
                          <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 backdrop-blur-xs hover:bg-slate-100 dark:border-slate-850 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={16} />
                </button>

                {/* Modal Visual Mockup Stage */}
                <div className="h-40 w-full border-b border-slate-150 bg-slate-950/80 p-2 overflow-hidden dark:border-slate-900">
                  {renderProjectMockup(selectedProject.image)}
                </div>

                {/* Content Block */}
                <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
                      {selectedProject.category.toUpperCase()} PROJECT
                    </span>
                    <span className="h-1 w-1 rounded-full bg-slate-400" />
                    <span className="text-xs text-slate-500">MERN Stack</span>
                  </div>

                  <h3 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-slate-100 md:text-2xl font-sans">
                    {selectedProject.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>

                  <h4 className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Core Technical Engineering Details:
                  </h4>

                  <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <li className="flex items-start space-x-2">
                      <Check size={12} className="text-green-500 mt-0.5 flex-none" />
                      <span>Complete offline capabilities with custom local structures and persistent models.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check size={12} className="text-green-500 mt-0.5 flex-none" />
                      <span>Full CORS compliance and hidden server proxies protecting sensitive user identities.</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check size={12} className="text-green-500 mt-0.5 flex-none" />
                      <span>Clean modular code structure adhering strictly to components division models.</span>
                    </li>
                  </ul>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center space-x-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-slate-900 dark:hover:bg-slate-850"
                    >
                      <Github size={14} />
                      <span>View GitHub Repository</span>
                    </a>
                    <a
                      href={selectedProject.liveUrl}
                      className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
                    >
                      <ExternalLink size={14} />
                      <span>Launch Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
