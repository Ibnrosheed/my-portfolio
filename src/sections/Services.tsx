import React from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data/portfolioData';
import { DynamicIcon } from '../components/DynamicIcon';

export const Services: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  return (
    <section
      id="services"
      className="relative bg-slate-50 px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            What I Offer
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl font-sans">
            Professional Engineering Services
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
          <p className="mx-auto mt-4 max-w-xl text-xs text-slate-500 dark:text-slate-400">
            Leveraging modern clean coding standards and database structures to deliver modular, secure, and blazing-fast web portals.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {servicesData.map(service => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/30 hover:scale-[1.01] transition-all dark:border-slate-800/85 dark:bg-slate-900/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500 dark:bg-slate-950 dark:text-slate-400">
                <DynamicIcon name={service.iconName} size={24} />
              </div>

              <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors">
                {service.title}
              </h3>
              
              <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
