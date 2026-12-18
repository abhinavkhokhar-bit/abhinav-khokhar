import React from 'react';
import { featuredAchievement } from '../data/achievement';
import { ArrowUpRight, Award, Database } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { GithubIcon } from './Icons';

export const Achievement: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievement"
      aria-labelledby="achievement-heading"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/15 bg-[#08090C]/90 p-6 sm:p-10 lg:p-12 shadow-[0_0_50px_rgba(37,99,235,0.08)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-amber uppercase">
                  <Award className="w-3.5 h-3.5" />
                  <span>FEATURED ACHIEVEMENT</span>
                </span>
                <span className="text-white/20">·</span>
                <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
                  {featuredAchievement.scale}
                </span>
              </div>

              <h2
                id="achievement-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-sans uppercase mb-3"
              >
                {featuredAchievement.event} —{' '}
                <span className="text-cobalt-electric">{featuredAchievement.placement}</span>
              </h2>

              <div className="flex items-center gap-2 text-sm font-mono text-white/75 mb-5">
                <Database className="w-4 h-4 text-cobalt-electric flex-shrink-0" />
                <span>Project: {featuredAchievement.project}</span>
              </div>

              <p className="text-base sm:text-lg text-white/75 font-sans leading-relaxed mb-6">
                {featuredAchievement.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {featuredAchievement.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded text-xs font-mono bg-white/[0.04] text-white/85 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start lg:items-end justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10 min-w-[220px]">
              <div className="lg:text-right">
                <div className="text-xs font-mono uppercase tracking-widest text-[#9299A8] mb-1">
                  Ranking
                </div>
                <div className="text-3xl sm:text-4xl font-bold font-sans text-white">
                  7th <span className="text-lg font-mono text-white/50">/ 5,200+</span>
                </div>
                <div className="text-xs font-mono text-white/50 mt-1">
                  Registrations
                </div>
              </div>

              <a
                href={featuredAchievement.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Inspect FinSight AI</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
