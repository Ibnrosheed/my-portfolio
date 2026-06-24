import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, Heart, Eye, Compass, Trophy, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Reusable Counter Component
const CountUp: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  // Parse actual number from string, e.g. "1,500+" -> 1500
  const numericVal = parseInt(value.replace(/[,+]/g, ''), 10);
  const isPlus = value.includes('+');

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericVal;
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = Math.ceil(end / totalSteps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, numericVal]);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num.toString();
  };

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <span className="text-3xl font-extrabold text-blue-500 dark:text-blue-400 sm:text-4xl">
        {formatNumber(count)}
        {isPlus && '+'}
      </span>
      <span className="mt-2 text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
        {label}
      </span>
    </div>
  );
};

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  return (
    <section
      id="about"
      className="relative bg-slate-50 px-6 py-24 transition-colors duration-500 dark:bg-[#0F172A] light:bg-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-xs font-bold tracking-widest text-blue-500 uppercase dark:text-blue-400">
            About Me
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Who I Am & Where I'm Headed
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded bg-blue-500" />
        </div>

        {/* Stats Section */}
        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {personalInfo.stats.map((stat, i) => (
            <CountUp key={i} value={stat.value} label={stat.label} />
          ))}
        </div>

        {/* Bio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Column 1: Bio & Vision (Spans 7 cols on large) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Professional Biography
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                I am Opeyemi, Yusuf Olanrewaju, a committed and goal-driven Full Stack Web Developer. My journey is built on honesty, clean layouts, and secure backend patterns. Currently, I hold strong operational expertise in the <strong>MERN (MongoDB, Express.js, React, Node.js) Stack</strong>, shipping highly performant responsive websites and authenticated API pipelines.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                I do not exaggerate my accomplishments; instead, I prioritize absolute transparency and strict architectural discipline. I write clean, robust code, ensuring database calls are fully optimized, and security is never treated as an afterthought.
              </p>
            </motion.div>

            {/* Cards for Mission & Vision */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <motion.div
                variants={itemVariants}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <Target size={20} />
                </div>
                <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-100">
                  My Mission
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  To engineer web platforms that combine bulletproof server-side protection, modular component layouts, and smooth micro-interactions that elevate real business value.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10 text-green-500 dark:text-green-400">
                  <Compass size={20} />
                </div>
                <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-100">
                  Career Vision
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  To transition systematically from MERN stack specialization into multi-language cloud-architectural roles incorporating DevOps pipelines, system security, and PHP/Python systems.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Column 2: Motivations & Objectives (Spans 5 cols on large) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <Heart size={18} className="text-red-500" />
                <span>What Motivates Me</span>
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                I am fueled by the intellectual challenge of solving structural backend complexities and translating brand concepts into beautiful UI designs. Witnessing clean modules fit together flawlessly to form secure, high-speed customer platforms is what keeps me coding daily.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <Eye size={18} className="text-blue-500" />
                <span>Career Objectives</span>
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
                <li className="flex items-start space-x-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span>Establish solid mastery over TypeScript and strict compile-time safety protocols.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span>Build multi-framework versatility through deep studying of PHP/Laravel and Python/Django ecosystems.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span>Incorporate cloud operations (AWS, Docker) to orchestrate distributed services seamlessly.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <Trophy size={18} className="text-yellow-500" />
                <span>Core Engineering Values</span>
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Honesty', 'Technical Discipline', 'Constant Study', 'Detail Precision', 'Clean Formatting', 'Security Priority'].map((val, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-slate-900/40"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <GraduationCap size={18} className="text-blue-500" />
                <span>Academic Education</span>
              </h3>
              <div className="mt-4 space-y-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="relative pl-4 border-l-2 border-blue-500/35">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">
                    BSc in Computer Science &bull; First Class Honour
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                    Ladoke Akintola University of Technology (LAUTECH)
                  </p>
                </div>
                <div className="relative pl-4 border-l-2 border-blue-500/35">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">
                    HND in Computer Science
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                    The Polytechnic of Ibadan
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
