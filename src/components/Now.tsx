import React from 'react';
import { nowData } from '../data/now';
import { Hammer, BookOpen, Compass, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const Now: React.FC = () => {
  return (
    <section id="now" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">CURRENT FOCUS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              NOW
            </h2>
          </div>

          <div className="mt-4 md:mt-0 flex items-center gap-2 text-xs font-mono text-[#9299A8]">
            <Clock className="w-3.5 h-3.5 text-amber" />
            <span>STATUS: <span className="text-white/80">{nowData.lastUpdated}</span></span>
          </div>
        </div>

        {/* 3 Columns: Building, Learning, Exploring */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Building */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-white/10">
                <div className="p-2 rounded-lg bg-cobalt/10 text-cobalt-electric border border-cobalt/20">
                  <Hammer className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold tracking-wider text-white uppercase">
                  {nowData.building.title}
                </h3>
              </div>

              <div className="space-y-6">
                {nowData.building.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans pl-3 border-l border-white/10">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.06] text-[11px] font-mono text-white/40">
              FOCUS: WORKING SYSTEMS
            </div>
          </motion.div>

          {/* Column 2: Learning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-white/10">
                <div className="p-2 rounded-lg bg-amber/10 text-amber border border-amber/20">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold tracking-wider text-white uppercase">
                  {nowData.learning.title}
                </h3>
              </div>

              <div className="space-y-6">
                {nowData.learning.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans pl-3 border-l border-white/10">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.06] text-[11px] font-mono text-white/40">
              FOCUS: FOUNDATIONAL RIGOR
            </div>
          </motion.div>

          {/* Column 3: Exploring */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-white/10">
                <div className="p-2 rounded-lg bg-cobalt/10 text-[#93C5FD] border border-cobalt/20">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold tracking-wider text-white uppercase">
                  {nowData.exploring.title}
                </h3>
              </div>

              <div className="space-y-6">
                {nowData.exploring.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <h4 className="text-sm font-semibold text-white mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans pl-3 border-l border-white/10">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.06] text-[11px] font-mono text-white/40">
              FOCUS: PERSPECTIVE &amp; SYNTHESIS
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
