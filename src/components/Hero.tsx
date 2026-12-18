import React, { useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Controlled visual handoff transforms
  // As user scrolls, the secondary elements fade out first, while the monumental name
  // compresses slightly and recedes gracefully into the arrival of Selected Work
  const nameScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.94]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.5, 0.85], [1, 0.85, 0.35]);
  const nameY = useTransform(scrollYProgress, [0, 0.85], [0, -20]);

  const subElementsOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const subElementsY = useTransform(scrollYProgress, [0, 0.45], [0, -15]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[96svh] flex flex-col justify-center pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent"
    >
      {/* Main Hero Content with smooth scroll handoff */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col items-start max-w-5xl">
          
          {/* Micro-label pill */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: subElementsOpacity, y: subElementsY }}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full liquid-glass-pill text-[11px] font-mono tracking-widest text-[#9299A8] uppercase mb-8 border border-white/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(245,158,11,0.6)] animate-pulse" />
            <span>{siteConfig.supportingIdentity}</span>
          </motion.div>

          {/* Colossal Typographic Name: Smooth Compression & Receding Handoff */}
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: nameScale, opacity: nameOpacity, y: nameY }}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 select-none origin-left"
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
            style={shouldReduceMotion ? undefined : { opacity: subElementsOpacity, y: subElementsY }}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-12"
          >
            <p className="text-xl sm:text-2xl md:text-3xl text-[#F5F5F5]/90 font-normal leading-snug tracking-tight font-sans">
              <span className="text-white font-medium">Building technology.</span>{' '}
              <span className="text-white font-medium">Creating businesses.</span>{' '}
              Exploring the{' '}
              <span className="editorial-serif italic text-white/95 text-[1.15em]">
                future of finance
              </span>
              .
            </p>
          </motion.div>

          {/* Primary & Secondary Call to Actions */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: subElementsOpacity, y: subElementsY }}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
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

      {/* Structural Convergence Transition into Selected Work */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: nameOpacity }}
        className="absolute bottom-4 inset-x-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none text-xs font-mono text-white/35"
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cobalt-electric animate-pulse" />
          <span className="tracking-widest uppercase">TRANSITION // EXHIBITION INGRESS</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="tracking-widest uppercase">IBM DB2HACK 2026 · 7TH PLACE</span>
          <span className="text-cobalt-electric">↓</span>
        </div>
      </motion.div>
    </section>
  );
};
