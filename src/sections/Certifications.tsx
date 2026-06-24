import React from 'react';
import { motion } from 'motion/react';
import { certificationsData } from '../data/portfolioData';
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';

export const Certifications: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  return (
    <section
      id="certifications"
      className="relative bg-slate-50 px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            Credentials
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Certifications & Training
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            Verified qualifications validating MERN stack design principles, responsive structures, and advanced JavaScript frameworks.
          </p>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {certificationsData.map(cert => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/30 hover:scale-[1.01] transition-all dark:border-slate-800/85 dark:bg-slate-900/40"
            >
              {/* Top Banner Accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-green-500 opacity-80" />

              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500 dark:bg-slate-950 dark:text-slate-400">
                  <Award size={22} />
                </div>
                
                {/* Secure Badge */}
                <span className="inline-flex items-center rounded-md bg-green-500/10 border border-green-500/20 px-2 py-0.5 text-[8px] font-bold text-green-500 dark:bg-green-400/10 dark:text-green-400">
                  <ShieldCheck size={10} className="mr-0.5" /> VERIFIED
                </span>
              </div>

              <h3 className="mt-5 text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors font-sans">
                {cert.name}
              </h3>

              <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {cert.issuer}
              </p>

              {/* Footer details */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-850/60">
                <div className="flex items-center space-x-1 text-slate-400 text-[11px] font-medium">
                  <Calendar size={12} />
                  <span>{cert.issueDate}</span>
                </div>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-blue-500 hover:text-blue-600 dark:text-blue-400"
                >
                  <span>Verify</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
