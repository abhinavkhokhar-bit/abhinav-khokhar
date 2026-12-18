import React from 'react';
import { experimentThemes } from '../data/experiments';
import { motion, useReducedMotion } from 'framer-motion';

export const IdeasExperiments: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="ideas" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        {/* Visual Conduit Ingress from Mental Model Synthesis */}
        <div className="flex flex-col items-center justify-center -mt-6 mb-8 pointer-events-none">
          <div className="w-px h-10 bg-gradient-to-b from-amber/50 to-transparent" />
        </div>

        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-amber uppercase">EXPLORATIONS // WORKING HYPOTHESES</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              IDEAS / EXPERIMENTS
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Unfinished ideas, technical hypotheses, and open areas of experimentation.
          </p>
        </motion.div>

        {/* Linear Research Inquiry Stream (Lab Log / Inquiry Register) */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {experimentThemes.map((item, index) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12 lg:py-14 group"
            >
              {/* Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-cobalt-electric uppercase tracking-wider font-semibold">
                    0{index + 1} // {item.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-white/[0.03] text-[11px] text-[#9299A8] border border-white/10">
                    {item.status}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 group-hover:text-white transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-base sm:text-lg text-white/75 font-sans leading-relaxed max-w-3xl mb-6">
                {item.description}
              </p>

              {/* Prominent Open Inquiry Callout */}
              <div className="border-l-2 border-amber/70 bg-amber/[0.02] pl-5 sm:pl-6 py-4 my-6 rounded-r-xl shadow-[inset_2px_0_16px_rgba(245,158,11,0.05)]">
                <div className="text-[11px] font-mono uppercase tracking-widest text-amber mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                  <span>Open Inquiry</span>
                </div>
                <p className="editorial-serif italic text-xl sm:text-2xl lg:text-3xl text-white/95 leading-snug">
                  "{item.inquiry}"
                </p>
              </div>

              {/* Minimal Inline Technical Tokens */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-white/40 mr-1 uppercase">Keywords:</span>
                {item.focusKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs font-mono text-[#9299A8] bg-white/[0.02] px-2.5 py-0.5 rounded border border-white/[0.06]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 p-4 rounded-xl border border-white/[0.07] bg-white/[0.01] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/40"
        >
          <span>NOTE: ONGOING EXPLORATIONS AND HYPOTHESES, NOT LAUNCHED COMMERCIAL PRODUCTS.</span>
          <span className="text-amber font-medium">CONTINUOUS REVISION</span>
        </motion.div>
      </div>
    </section>
  );
};
