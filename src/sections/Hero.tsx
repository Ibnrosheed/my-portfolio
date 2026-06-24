import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, Download, Send, Terminal, Cpu, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { TypingAnimation } from '../components/TypingAnimation';

export const Hero: React.FC = () => {
  const typingWords = [
    'MERN Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Backend Developer',
    'Future PHP Developer',
    'Future Python Developer',
    'Future Cloud Engineer'
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0F172A] px-6 py-28 transition-colors duration-500 dark:bg-[#0F172A] light:bg-slate-50 light:text-slate-900"
    >
      {/* Premium Floating Animated Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-[10%] left-[10%] h-96 w-96 rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-500/5 light:bg-blue-400/10"
        />
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-[10%] right-[10%] h-[500px] w-[500px] rounded-full bg-green-500/10 blur-[120px] dark:bg-green-500/5 light:bg-green-400/10"
        />
        {/* Fine background dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.15] dark:opacity-[0.15] light:opacity-[0.05]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Introduction Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6 text-center lg:text-left"
        >
          {/* Subtle Accent Label */}
          <div className="inline-flex items-center justify-center space-x-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-blue-500 dark:border-blue-400/20 dark:bg-blue-400/5 dark:text-blue-400 lg:justify-start w-fit mx-auto lg:mx-0">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            <span>AVAILABLE FOR FREELANCE & CONTRACST</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl light:text-slate-900 font-sans">
            <span className="block text-xl font-medium tracking-wide text-slate-400 dark:text-slate-400 light:text-slate-500">
              Hello, I'm
            </span>
            <span className="bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-400 bg-clip-text text-transparent font-extrabold">
              {personalInfo.name}
            </span>
          </h1>

          {/* Typing animation block */}
          <div className="text-xl font-bold tracking-tight text-slate-300 sm:text-2xl md:text-3xl light:text-slate-700 min-h-[40px]">
            <TypingAnimation words={typingWords} />
          </div>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-400 dark:text-slate-400 light:text-slate-600 sm:text-base lg:mx-0">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              onClick={() => handleScrollTo('projects')}
              className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="inline-flex items-center justify-center space-x-2 rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-blue-500/50 hover:bg-slate-800 hover:text-slate-100 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900/50 light:bg-white light:border-slate-200 light:text-slate-700 light:hover:bg-slate-100"
            >
              <span>Hire Me</span>
              <Send size={16} />
            </button>

            <a
              href={personalInfo.resumeUrl}
              className="inline-flex items-center justify-center space-x-2 rounded-xl border border-slate-800 bg-slate-900/20 px-6 py-3.5 text-sm font-semibold text-slate-400 hover:text-slate-100 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] dark:border-slate-800/50 light:border-slate-200 light:text-slate-500 light:hover:text-slate-800"
            >
              <Download size={16} />
              <span>Resume</span>
            </a>
          </div>

          {/* Social Icons Strip */}
          <div className="flex items-center justify-center space-x-5 pt-4 lg:justify-start">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-blue-500/50 hover:text-blue-500 hover:scale-110 dark:border-slate-800 dark:bg-slate-900/50 light:bg-white light:border-slate-200 light:text-slate-500 light:hover:border-blue-500"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-blue-500/50 hover:text-blue-500 hover:scale-110 dark:border-slate-800 dark:bg-slate-900/50 light:bg-white light:border-slate-200 light:text-slate-500 light:hover:border-blue-500"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={personalInfo.socials.email}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 transition-all hover:border-blue-500/50 hover:text-blue-500 hover:scale-110 dark:border-slate-800 dark:bg-slate-900/50 light:bg-white light:border-slate-200 light:text-slate-500 light:hover:border-blue-500"
              aria-label="Email Contact"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* Premium Animated Interactive Panel Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Main Visual Frame */}
          <div className="relative mx-auto max-w-[500px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 p-1 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 light:bg-white light:border-slate-200 light:shadow-xl">
            {/* Window bar control nodes */}
            <div className="flex items-center justify-between border-b border-slate-900 px-4 py-3 dark:border-slate-900 light:border-slate-100">
              <div className="flex space-x-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-[10px] tracking-wide text-slate-500 dark:text-slate-500">
                yusuf_portfolio_sys.ts
              </span>
              <div className="w-10" />
            </div>

            {/* Simulated Server/IDE Panel View */}
            <div className="p-5 font-mono text-[11px] leading-relaxed text-slate-300 dark:text-slate-300 light:text-slate-800 min-h-[320px] flex flex-col justify-between">
              <div>
                <span className="text-emerald-400">~/opeyemi-yusuf-dev</span>
                <span className="text-slate-400"> $</span> npm run build:skills
                <br />
                <span className="text-slate-500">
                  &gt; Bundling assets, validating database schemas...
                </span>
                <br />
                <br />
                <span className="text-blue-400">const</span>{' '}
                <span className="text-slate-200 dark:text-slate-200 light:text-slate-800">developer</span> = &#123;
                <div className="pl-4">
                  name: <span className="text-green-400">'Opeyemi, Yusuf Olanrewaju'</span>,
                  <br />
                  stack: [<span className="text-green-400">'MERN'</span>,{' '}
                  <span className="text-green-400">'React'</span>,{' '}
                  <span className="text-green-400">'Node'</span>,{' '}
                  <span className="text-green-400">'MongoDB'</span>],
                  <br />
                  activeStudies: [<span className="text-green-400">'TypeScript'</span>,{' '}
                  <span className="text-green-400">'PHP'</span>,{' '}
                  <span className="text-green-400">'Python'</span>],
                  <br />
                  futureInterests: [<span className="text-green-400">'DevOps'</span>,{' '}
                  <span className="text-green-400">'AWS'</span>,{' '}
                  <span className="text-green-400">'Docker'</span>],
                  <br />
                  motivation: <span className="text-emerald-400">"Honest execution & scalable structures"</span>
                </div>
                &#125;;
              </div>

              {/* Graphical Database node mapping diagram inside the terminal frame */}
              <div className="border-t border-slate-900 mt-4 pt-4 dark:border-slate-900 light:border-slate-100">
                <div className="flex justify-between items-center text-[10px] text-slate-500 mb-2">
                  <span>ACTIVE MERN PIPELINE</span>
                  <span className="text-emerald-500 animate-pulse">● STABLE CONNECTION</span>
                </div>
                <div className="flex justify-between items-center gap-2 text-center bg-slate-900/40 p-3 rounded-lg border border-slate-900 dark:border-slate-900 light:bg-slate-50 light:border-slate-100">
                  <div className="flex-1 flex flex-col items-center">
                    <Code2 size={16} className="text-blue-500 mb-1" />
                    <span className="text-[9px] font-bold">React UI</span>
                  </div>
                  <div className="h-0.5 w-6 bg-slate-800 flex-none" />
                  <div className="flex-1 flex flex-col items-center">
                    <Cpu size={16} className="text-blue-400 mb-1" />
                    <span className="text-[9px] font-bold">Express API</span>
                  </div>
                  <div className="h-0.5 w-6 bg-slate-800 flex-none" />
                  <div className="flex-1 flex flex-col items-center">
                    <Terminal size={16} className="text-emerald-400 mb-1" />
                    <span className="text-[9px] font-bold">Node Engine</span>
                  </div>
                  <div className="h-0.5 w-6 bg-slate-800 flex-none" />
                  <div className="flex-1 flex flex-col items-center">
                    <Cpu size={16} className="text-green-500 mb-1" />
                    <span className="text-[9px] font-bold">MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative glowing backdrops behind the window */}
          <div className="absolute -right-4 -bottom-4 -z-10 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute -left-4 -top-4 -z-10 h-72 w-72 rounded-full bg-green-500/5 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};
