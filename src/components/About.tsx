import React from 'react';
import { Cpu, Compass, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-28 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 pb-8 border-b border-white/[0.08]">
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">BACKGROUND // ETHOS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase mb-6">
              ABOUT
            </h2>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="editorial-serif italic text-2xl sm:text-3xl lg:text-4xl text-white/90 leading-tight"
          >
            "Understanding how things work by building them from first principles."
          </motion.p>
        </div>

        {/* Calm Reading Essay Layout */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 text-lg sm:text-xl text-white/80 font-sans leading-relaxed"
        >
          <p className="text-white/95 font-medium leading-relaxed">
            I'm a Computer Science student interested in building AI-powered products and technology businesses. I enjoy turning ideas into practical software, exploring business opportunities, and using technology to create real-world value.
          </p>

          <p>
            My technical interests include AI engineering, backend systems, databases, and fintech—practiced by building working systems like FinSight AI (7th place out of 5,200+ registrations at IBM Db2Hack 2026), AuditPilot, HackForge AI, and Real Estate Copilot.
          </p>

          <p>
            I am particularly interested in financial technology, AI-powered financial products, and financial software infrastructure—pairing deterministic backend correctness and database-enforced security with practical, sustainable product design.
          </p>
        </motion.div>

        {/* Technical Focus & Foundations Bar */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="my-16 py-8 border-y border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-8 text-sm"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white/[0.03] border border-white/10 text-cobalt-electric flex-shrink-0 mt-0.5">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#9299A8] uppercase tracking-wider mb-1">Technical Focus</div>
              <div className="font-semibold text-white">AI, Backend &amp; FinTech</div>
              <div className="text-xs text-white/60 mt-0.5 font-sans">Database-first systems, APIs, and applied AI</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white/[0.03] border border-white/10 text-amber flex-shrink-0 mt-0.5">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#9299A8] uppercase tracking-wider mb-1">Direction</div>
              <div className="font-semibold text-white">Products &amp; Technology Businesses</div>
              <div className="text-xs text-white/60 mt-0.5 font-sans">Turning real-world problems into sustainable software</div>
            </div>
          </div>
        </motion.div>

        {/* Operating Principles as Quiet Measured Maxims */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#9299A8] mb-8">
            <Layers className="w-3.5 h-3.5 text-cobalt-electric" />
            <span>Operating Principles // Working Tenets</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="border-t border-white/[0.08] pt-4">
              <div className="text-xs font-mono text-cobalt-electric mb-1 tracking-wider">01 // PRINCIPLE</div>
              <div className="text-base font-bold text-white mb-2">Evidence Over Claims</div>
              <p className="text-sm text-white/70 leading-relaxed font-sans">
                Demonstrate capability through the quality and clarity of working code and thoughtful design rather than unsupported assertions.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <div className="text-xs font-mono text-cobalt-electric mb-1 tracking-wider">02 // PRINCIPLE</div>
              <div className="text-base font-bold text-white mb-2">First-Principles Implementation</div>
              <p className="text-sm text-white/70 leading-relaxed font-sans">
                Build minimum working prototypes to understand the core constraints and trade-offs of a problem.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <div className="text-xs font-mono text-amber mb-1 tracking-wider">03 // PRINCIPLE</div>
              <div className="text-base font-bold text-white mb-2">Financial Systems Rigor</div>
              <p className="text-sm text-white/70 leading-relaxed font-sans">
                Pair AI-assisted workflows with deterministic SQL validation, strict schemas, and clear audit boundaries.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <div className="text-xs font-mono text-amber mb-1 tracking-wider">04 // PRINCIPLE</div>
              <div className="text-base font-bold text-white mb-2">Continuous Learning</div>
              <p className="text-sm text-white/70 leading-relaxed font-sans">
                Stay humble, remain curious, and treat every project as an opportunity to sharpen technical and conceptual rigor.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-white/40">
            <span>DISCIPLINE &amp; RIGOR</span>
            <span className="text-cobalt-electric">BTECH CSE · AI/ML</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
