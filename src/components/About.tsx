import React from 'react';
import { Cpu, Compass, Layers, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">BACKGROUND</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              ABOUT
            </h2>
          </div>
          <div className="mt-4 md:mt-0 max-w-md">
            <p className="editorial-serif italic text-2xl text-white/90">
              "Understanding how things work by building them from first principles."
            </p>
          </div>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-base sm:text-lg text-white/80 font-sans leading-relaxed"
          >
            <p className="text-white/90 font-medium">
              I am a BTech CSE student specializing in AI/ML, interested in building software, experimenting with AI, understanding products and businesses, and exploring ideas across technology and the wider world.
            </p>

            <p>
              Rather than passively following hype cycles, I prefer understanding things by implementing working concepts. Whether examining railway operations in AutoBlock AI, sketching geometric interactions in MathMesh, or structuring personal knowledge systems, building software provides a concrete feedback loop that theory alone cannot replace.
            </p>

            <p>
              At the same time, I believe that building good software requires more than just writing code. It requires understanding human incentives, historical technological transitions, market dynamics, and the physical realities of the world we live in. I spend my time connecting these domains to develop better judgment about what to build and why.
            </p>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl liquid-glass">
                <div className="flex items-center gap-2 text-xs font-mono text-cobalt-electric uppercase mb-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Technical Focus</span>
                </div>
                <div className="text-sm font-semibold text-white">Software &amp; Applied AI</div>
                <div className="text-xs text-[#9299A8] mt-0.5">Building working concepts and interface tools</div>
              </div>

              <div className="p-4 rounded-xl liquid-glass">
                <div className="flex items-center gap-2 text-xs font-mono text-[#9299A8] uppercase mb-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Perspective</span>
                </div>
                <div className="text-sm font-semibold text-white">Cross-Domain Thinking</div>
                <div className="text-xs text-[#9299A8] mt-0.5">Connecting technology, business, and human incentives</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Approach & Principles Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 liquid-glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber mb-4">
                <Sparkles className="w-4 h-4 text-amber" />
                <span>Operating Approach</span>
              </div>

              <div className="space-y-4">
                <div className="pb-3 border-b border-white/[0.06]">
                  <div className="text-sm font-semibold text-white mb-1">1. Evidence Over Claims</div>
                  <div className="text-xs text-white/65 leading-relaxed font-sans">
                    Demonstrate capability through the quality and clarity of working code and thoughtful design rather than unsupported assertions.
                  </div>
                </div>

                <div className="pb-3 border-b border-white/[0.06]">
                  <div className="text-sm font-semibold text-white mb-1">2. First-Principles Implementation</div>
                  <div className="text-xs text-white/65 leading-relaxed font-sans">
                    Build minimum working prototypes to understand the core constraints and trade-offs of a problem.
                  </div>
                </div>

                <div className="pb-3 border-b border-white/[0.06]">
                  <div className="text-sm font-semibold text-white mb-1">3. Interdisciplinary Curiosity</div>
                  <div className="text-xs text-white/65 leading-relaxed font-sans">
                    Draw insights from history, economics, and human psychology to inform software design and product thinking.
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold text-white mb-1">4. Continuous Learning</div>
                  <div className="text-xs text-white/65 leading-relaxed font-sans">
                    Stay humble, remain curious, and treat every project as an opportunity to sharpen technical and conceptual rigor.
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cobalt-electric" />
                <span>FOUNDATIONS</span>
              </span>
              <span>BTECH CSE · AI/ML</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
