import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { blogPostsData } from '../data/portfolioData';
import { BlogPost } from '../types';
import { Search, Calendar, Clock, BookOpen, X, ChevronRight, Tag } from 'lucide-react';

export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const filteredPosts = blogPostsData.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  return (
    <section
      id="blog"
      className="relative bg-slate-50 px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Journal
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Technical Publications
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            A weekly log exploring architectural engineering, schema validations, compile-time type safety, and my active studying milestones.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 mx-auto max-w-md relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search publications by keyword or tags..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-slate-200 bg-white shadow-sm focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
          />
        </div>

        {/* Empty Search Fallback */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-sm font-semibold text-slate-400">No publications found matching your search.</p>
          </div>
        )}

        {/* Publications Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map(post => (
            <article
              key={post.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/30 hover:shadow-md transition-all dark:border-slate-800/85 dark:bg-slate-900/40"
            >
              <div>
                {/* Meta Row */}
                <div className="flex items-center space-x-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">
                  <span className="text-blue-500 dark:text-blue-400">{post.category}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300" />
                  <span className="flex items-center gap-0.5">
                    <Clock size={10} /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors font-sans">
                  {post.title}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6">
                {/* Tag Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {post.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-100 bg-slate-50 px-2 py-0.5 text-[9px] font-semibold text-slate-400 dark:border-slate-850 dark:bg-slate-950 dark:text-slate-400 flex items-center gap-0.5"
                    >
                      <Tag size={8} /> {tag}
                    </span>
                  ))}
                </div>

                {/* Read Button */}
                <button
                  onClick={() => setSelectedPost(post)}
                  className="flex items-center text-xs font-bold text-blue-500 hover:text-blue-600 dark:text-blue-400 cursor-pointer"
                >
                  <span>Read Article</span>
                  <ChevronRight size={14} className="ml-1 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Detailed Modal Reader */}
        <AnimatePresence>
          {selectedPost && (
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
                {/* Close Trigger */}
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 backdrop-blur-xs hover:bg-slate-100 dark:border-slate-850 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Close publication"
                >
                  <X size={16} />
                </button>

                {/* Header detail strip */}
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-150 dark:bg-slate-900/40 dark:border-slate-900">
                  <div className="flex flex-wrap gap-3 items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span className="text-blue-500">{selectedPost.category}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-400" />
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {selectedPost.date}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-slate-400" />
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {selectedPost.readTime}
                    </span>
                  </div>
                </div>

                {/* Article Content Area */}
                <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 md:text-2xl font-sans">
                    {selectedPost.title}
                  </h3>

                  {/* Body Text */}
                  <p className="mt-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                    {selectedPost.content}
                  </p>

                  <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-850">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                      Article Tags:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPost.tags.map(tag => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer close option */}
                <div className="bg-slate-50 px-6 py-4 border-t border-slate-150 flex justify-end dark:bg-slate-900/40 dark:border-slate-900">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 py-2 dark:bg-slate-800 dark:hover:bg-slate-750 cursor-pointer"
                  >
                    Close Article
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
