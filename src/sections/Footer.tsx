import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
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
    <footer className="relative bg-slate-950 border-t border-slate-900 py-12 px-6 dark:bg-slate-950 light:bg-slate-50 light:border-slate-200">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-center md:text-left">
        
        {/* Branding */}
        <div>
          <button
            onClick={() => handleScrollTo('home')}
            className="text-lg font-black tracking-wider text-white hover:opacity-80 transition-opacity dark:text-white light:text-slate-900 cursor-pointer"
          >
            YUSUF OPEYEMI
          </button>
          <p className="mt-1 text-xs text-slate-500">
            Full Stack Web Developer &bull; Lagos, Nigeria
          </p>
        </div>

        {/* Made Credit */}
        <div className="text-xs text-slate-500 font-medium">
          <span>Made with </span>
          <span className="text-blue-500">&hearts;</span>
          <span> React 19 + Tailwind CSS</span>
        </div>

        {/* Social Hooks */}
        <div className="flex items-center justify-center space-x-4">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors light:bg-white light:border-slate-200"
            aria-label="GitHub Link"
          >
            <Github size={16} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors light:bg-white light:border-slate-200"
            aria-label="LinkedIn Link"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={personalInfo.socials.email}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors light:bg-white light:border-slate-200"
            aria-label="Email Link"
          >
            <Mail size={16} />
          </a>
          
          {/* Subtle footer back to top shortcut */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-slate-400 hover:border-blue-500/50 hover:text-blue-500 transition-colors light:bg-white light:border-slate-200 cursor-pointer"
            aria-label="Scroll to top shortcut"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      {/* Underbar Copyright */}
      <div className="mx-auto max-w-7xl mt-8 pt-6 border-t border-slate-900 flex justify-between text-[10px] text-slate-600 dark:border-slate-900 light:border-slate-200">
        <span>© 2026 Opeyemi, Yusuf Olanrewaju. All Rights Reserved.</span>
        <span>Honest architecture, reliable coding.</span>
      </div>
    </footer>
  );
};
