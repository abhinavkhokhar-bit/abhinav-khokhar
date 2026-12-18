import React, { useState } from 'react';
import { thinkingPillars } from '../data/thinking';
import { Cpu, Server, Coins, Database, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  ai: <Cpu className="w-5 h-5 text-[#818CF8]" />,
  backend: <Server className="w-5 h-5 text-amber" />,
  fintech: <Coins className="w-5 h-5 text-emerald-400" />,
  databases: <Database className="w-5 h-5 text-[#93C5FD]" />,
  reliability: <ShieldCheck className="w-5 h-5 text-[#60A5FA]" />
};

export const HowIThink: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const selectedPillar = thinkingPillars.find((p) => p.id === selectedPillarId);

  return (
    <section
      id="thinking"
      className="py-32 sm:py-48 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Minimal Eyebrow */}
        <div className="text-center mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
            <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
              02 // MENTAL LANDSCAPE
            </span>
          </div>
          <h2 className="text-xs font-mono tracking-widest text-cobalt-electric uppercase">
            HOW I THINK
          </h2>
        </div>

        {/* Spatial Constellation: The 5 Disciplines Floating Freely in Negative Space (NO CARDS) */}
        <div className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] w-full flex items-center justify-center my-8">
          {/* Subtle Abstract Intersecting Connecting Lines */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600">
              {/* Converging filaments connecting the five spatial coordinate nodes */}
              {/* Apex to mid-flanks */}
              <line x1="500" y1="75" x2="200" y2="230" stroke="rgba(37,99,235,0.18)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="500" y1="75" x2="800" y2="230" stroke="rgba(37,99,235,0.18)" strokeWidth="1" strokeDasharray="4 4" />

              {/* Mid-flank horizontal bridge */}
              <line x1="200" y1="230" x2="800" y2="230" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

              {/* Mid-flanks down to lower foundations */}
              <line x1="200" y1="230" x2="280" y2="480" stroke="rgba(37,99,235,0.16)" strokeWidth="1" />
              <line x1="800" y1="230" x2="720" y2="480" stroke="rgba(37,99,235,0.16)" strokeWidth="1" />

              {/* Lower foundation bridge */}
              <line x1="280" y1="480" x2="720" y2="480" stroke="rgba(245,158,11,0.18)" strokeWidth="1" strokeDasharray="3 3" />

              {/* Apex diagonals to lower foundations */}
              <line x1="500" y1="75" x2="280" y2="480" stroke="rgba(96,165,250,0.10)" strokeWidth="1" />
              <line x1="500" y1="75" x2="720" y2="480" stroke="rgba(96,165,250,0.10)" strokeWidth="1" />

              {/* Intersecting center nodes */}
              <circle cx="500" cy="230" r="3" fill="#2563EB" fillOpacity="0.45" />
              <circle cx="500" cy="230" r="8" stroke="#2563EB" strokeOpacity="0.25" fill="none" />
              <circle cx="500" cy="285" r="2.5" fill="#F59E0B" fillOpacity="0.35" />
            </svg>
          </div>

          {/* Node 1: AI SYSTEMS (Top Center Apex) */}
          <div className="absolute top-2 sm:top-6 left-1/2 -translate-x-1/2 z-10 text-center">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              onClick={() => setSelectedPillarId(selectedPillarId === 'ai' ? null : 'ai')}
              className="cursor-pointer group flex flex-col items-center select-none"
            >
              <div className="flex items-center justify-center gap-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                {iconMap.ai}
                <span className="text-[10px] font-mono text-white/40 uppercase">01 // GROUNDED AI</span>
              </div>
              <div className="text-2xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-widest text-white group-hover:text-cobalt-electric transition-colors uppercase whitespace-nowrap">
                AI SYSTEMS
              </div>
              <div className="hidden sm:block text-xs text-white/50 font-sans mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Retrieval, tool use &amp; fallbacks
              </div>
            </motion.div>
          </div>

          {/* Node 2: BACKEND (Mid Left Flank) */}
          <div className="absolute top-[33%] sm:top-[35%] left-3 sm:left-8 lg:left-16 z-10 text-left">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, x: -16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              onClick={() => setSelectedPillarId(selectedPillarId === 'backend' ? null : 'backend')}
              className="cursor-pointer group flex flex-col items-start select-none"
            >
              <div className="flex items-center gap-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                {iconMap.backend}
                <span className="text-[10px] font-mono text-amber uppercase">02 // SERVICES</span>
              </div>
              <div className="text-xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-widest text-white group-hover:text-amber transition-colors uppercase whitespace-nowrap">
                BACKEND
              </div>
              <div className="hidden sm:block text-xs text-white/50 font-sans mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Rust &amp; Python APIs
              </div>
            </motion.div>
          </div>

          {/* Node 3: FINTECH (Mid Right Flank) */}
          <div className="absolute top-[33%] sm:top-[35%] right-3 sm:right-8 lg:right-16 z-10 text-right">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, x: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
              onClick={() => setSelectedPillarId(selectedPillarId === 'fintech' ? null : 'fintech')}
              className="cursor-pointer group flex flex-col items-end select-none"
            >
              <div className="flex items-center justify-end gap-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-mono text-emerald-400 uppercase">03 // FINANCIAL TECH</span>
                {iconMap.fintech}
              </div>
              <div className="text-xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-widest text-white group-hover:text-emerald-400 transition-colors uppercase whitespace-nowrap">
                FINTECH
              </div>
              <div className="hidden sm:block text-xs text-white/50 font-sans mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Reconciliation &amp; auditability
              </div>
            </motion.div>
          </div>

          {/* Node 4: DATABASES (Lower Left Foundation) */}
          <div className="absolute bottom-4 sm:bottom-8 lg:bottom-10 left-3 sm:left-[12%] lg:left-[18%] z-10 text-left">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.24 }}
              onClick={() => setSelectedPillarId(selectedPillarId === 'databases' ? null : 'databases')}
              className="cursor-pointer group flex flex-col items-start select-none"
            >
              <div className="flex items-center gap-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                {iconMap.databases}
                <span className="text-[10px] font-mono text-[#93C5FD] uppercase">04 // DATA LAYER</span>
              </div>
              <div className="text-lg sm:text-2xl lg:text-4xl font-mono font-bold tracking-widest text-white group-hover:text-[#93C5FD] transition-colors uppercase whitespace-nowrap">
                DATABASES
              </div>
              <div className="hidden sm:block text-xs text-white/50 font-sans mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Hybrid SQL, vectors &amp; RLS
              </div>
            </motion.div>
          </div>

          {/* Node 5: RELIABILITY (Lower Right Foundation) */}
          <div className="absolute bottom-4 sm:bottom-8 lg:bottom-10 right-3 sm:right-[12%] lg:right-[18%] z-10 text-right">
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.30 }}
              onClick={() => setSelectedPillarId(selectedPillarId === 'reliability' ? null : 'reliability')}
              className="cursor-pointer group flex flex-col items-end select-none"
            >
              <div className="flex items-center justify-end gap-2 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-mono text-cobalt-electric uppercase">05 // VERIFICATION</span>
                {iconMap.reliability}
              </div>
              <div className="text-lg sm:text-2xl lg:text-4xl font-mono font-bold tracking-widest text-white group-hover:text-cobalt-electric transition-colors uppercase whitespace-nowrap">
                RELIABILITY
              </div>
              <div className="hidden sm:block text-xs text-white/50 font-sans mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Tests, schemas &amp; security
              </div>
            </motion.div>
          </div>
        </div>

        {/* Selected Discipline Inspection Drawer (Appears cleanly if clicked) */}
        {selectedPillar && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto my-12 p-6 rounded-2xl border border-white/10 bg-white/[0.02] text-center"
          >
            <div className="text-xs font-mono text-cobalt-electric uppercase tracking-widest mb-1">
              {selectedPillar.name} // INQUIRY FOCUS
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{selectedPillar.subtitle}</h3>
            <p className="text-sm text-white/70 font-sans mb-4 leading-relaxed">{selectedPillar.description}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {selectedPillar.themes.map((t) => (
                <span key={t} className="text-xs font-mono text-white/50 bg-white/[0.03] px-2.5 py-0.5 rounded border border-white/[0.06]">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* The Monumental Formula Culmination */}
        <div className="my-24 sm:my-36 text-center">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-white font-sans tracking-tight mb-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span className="font-semibold text-white">AI SYSTEMS</span>
              <span className="text-amber font-mono font-normal drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">×</span>
              <span className="font-semibold text-white">BACKEND</span>
              <span className="text-amber font-mono font-normal drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">×</span>
              <span className="font-semibold text-white">FINTECH</span>
              <span className="text-amber font-mono font-normal drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">×</span>
              <span className="font-semibold text-white">DATABASES</span>
              <span className="text-amber font-mono font-normal drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">×</span>
              <span className="font-semibold text-white">RELIABILITY</span>
            </div>

            {/* Monumental Signature Statement: One of the largest moments on the site */}
            <p className="editorial-serif italic text-3xl sm:text-5xl lg:text-7xl text-white/95 max-w-5xl mx-auto leading-[1.12] tracking-tight">
              "Grounded AI starts with reliable data and deterministic backend systems."
            </p>
          </motion.div>
        </div>

        {/* Visual Conduit Continuing Downward into Ideas */}
        <div className="flex flex-col items-center justify-center pt-8 pointer-events-none">
          <div className="w-px h-20 bg-gradient-to-b from-amber via-cobalt to-transparent" />
          <span className="text-[10px] font-mono tracking-widest text-amber uppercase mt-3">
            SYNTHESIS ↓ OPEN INQUIRIES
          </span>
        </div>
      </div>
    </section>
  );
};
