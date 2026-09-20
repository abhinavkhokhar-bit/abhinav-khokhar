import React from 'react';
import { experimentThemes } from '../data/experiments';
import { motion } from 'framer-motion';

export const IdeasExperiments: React.FC = () => {
  return (
    <section id="ideas" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-amber uppercase">EXPLORATIONS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              IDEAS / EXPERIMENTS
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Unfinished ideas, technical hypotheses, and open areas of experimentation.
          </p>
        </div>

        {/* Editorial Explorations Grid (2-Column Asymmetrical / Editorial Flow) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {experimentThemes.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-white/20 group"
            >
              <div>
                {/* Header Meta Line */}
                <div className="flex items-center justify-between text-xs font-mono text-white/50 mb-4 pb-3 border-b border-white/[0.06]">
                  <span className="text-cobalt-electric uppercase tracking-wider">0{index + 1} // {item.category}</span>
                  <span className="text-[#9299A8]">{item.status}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/75 font-sans leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Guiding Question - Editorial Integration */}
                <div className="border-l-2 border-amber/40 pl-4 py-1 mb-6">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-amber mb-1">
                    Open Inquiry
                  </div>
                  <p className="editorial-serif italic text-base text-white/90 leading-snug">
                    "{item.inquiry}"
                  </p>
                </div>
              </div>

              {/* Minimal Clean Tags */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                {item.focusKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs font-mono text-[#9299A8] bg-white/[0.03] px-2.5 py-1 rounded border border-white/[0.06]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 p-4 rounded-xl border border-white/[0.07] bg-white/[0.01] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/40">
          <span>NOTE: ONGOING EXPLORATIONS AND HYPOTHESES, NOT LAUNCHED COMMERCIAL PRODUCTS.</span>
          <span className="text-amber font-medium">CONTINUOUS REVISION</span>
        </div>
      </div>
    </section>
  );
};
