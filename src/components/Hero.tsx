import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[94svh] flex flex-col justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent"
    >
      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col items-start max-w-5xl">
          
          {/* Micro-label pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full liquid-glass-pill text-[11px] font-mono tracking-widest text-[#9299A8] uppercase mb-8 border border-white/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(245,158,11,0.6)] animate-pulse" />
            <span>{siteConfig.supportingIdentity}</span>
          </motion.div>

          {/* Colossal Typographic Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 select-none"
          >
            <h1 className="text-[14vw] sm:text-[11vw] lg:text-[8.5rem] font-bold tracking-tightest leading-[0.88] text-[#F5F5F5] flex flex-col uppercase font-sans">
              <span className="inline-block hover:text-white/90 transition-colors drop-shadow-sm">
                ABHINAV
              </span>
              <span className="inline-block text-white/90 hover:text-white transition-colors drop-shadow-sm">
                KHOKHAR
              </span>
            </h1>
          </motion.div>

          {/* Refined Positioning Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-12"
          >
            <p className="text-xl sm:text-2xl md:text-3xl text-[#F5F5F5]/90 font-normal leading-snug tracking-tight font-sans">
              I build <span className="text-white font-medium">software</span>, explore{' '}
              <span className="text-white font-medium">AI</span>, and connect ideas across{' '}
              <span className="editorial-serif italic text-white/95 text-[1.18em]">
                technology, business
              </span>{' '}
              and the world.
            </p>
          </motion.div>

          {/* Primary & Secondary Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <a
              href="#work"
              className="px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all flex items-center gap-2 group shadow-[0_0_25px_rgba(255,255,255,0.12)]"
            >
              <span>Explore My Work</span>
              <span className="font-mono text-base transition-transform group-hover:translate-x-1">→</span>
            </a>

            <a
              href="#thinking"
              className="px-7 py-3.5 rounded-full liquid-glass text-white/90 hover:text-white font-medium text-sm hover:bg-white/[0.08] transition-all flex items-center gap-2 group border border-white/15"
            >
              <span>How I Think</span>
              <span className="text-cobalt-electric font-mono transition-transform group-hover:translate-x-1 group-hover:text-amber transition-colors">→</span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
