import React from 'react';
import { nowData } from '../data/now';
import { Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const Now: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="now" className="py-28 sm:py-40 px-4 sm:px-6 lg:px-8 bg-transparent relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header: Open Desk Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 pb-8 border-b border-white/[0.08]"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
                ACTIVE DESK // CURRENT ATTENTION
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              NOW
            </h2>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs font-mono text-[#9299A8]">
            <Clock className="w-3.5 h-3.5 text-amber" />
            <span>STATUS: <span className="text-white/80">{nowData.lastUpdated}</span></span>
          </div>
        </motion.div>

        {/* Three Large Typographic Desk Areas (Open Canvas, Breathing Room, No UI Box Containers) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-20">
          {/* Desk Area 1: BUILDING */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="mb-8">
                <span className="text-xs font-mono text-cobalt-electric tracking-widest uppercase block mb-1">
                  01 // SYSTEMS
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase font-sans">
                  {nowData.building.title}
                </h3>
              </div>

              <div className="space-y-8">
                {nowData.building.items.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="text-base font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#9299A8] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-4 border-t border-white/[0.06] text-xs font-mono text-white/35">
              FOCUS: WORKING SYSTEMS
            </div>
          </motion.div>

          {/* Desk Area 2: LEARNING */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="mb-8">
                <span className="text-xs font-mono text-amber tracking-widest uppercase block mb-1">
                  02 // STUDY
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase font-sans">
                  {nowData.learning.title}
                </h3>
              </div>

              <div className="space-y-8">
                {nowData.learning.items.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="text-base font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#9299A8] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-4 border-t border-white/[0.06] text-xs font-mono text-white/35">
              FOCUS: FOUNDATIONAL RIGOR
            </div>
          </motion.div>

          {/* Desk Area 3: EXPLORING */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="mb-8">
                <span className="text-xs font-mono text-[#93C5FD] tracking-widest uppercase block mb-1">
                  03 // PERSPECTIVE
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase font-sans">
                  {nowData.exploring.title}
                </h3>
              </div>

              <div className="space-y-8">
                {nowData.exploring.items.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="text-base font-semibold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#9299A8] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-4 border-t border-white/[0.06] text-xs font-mono text-white/35">
              FOCUS: PERSPECTIVE &amp; SYNTHESIS
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
