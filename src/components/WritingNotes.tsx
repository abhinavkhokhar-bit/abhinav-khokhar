import React, { useState } from 'react';
import { writingEntries, type WritingEntry } from '../data/writing';
import { ArrowRight, Clock, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export const WritingNotes: React.FC = () => {
  const [activeNote, setActiveNote] = useState<WritingEntry | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="writing" className="py-28 sm:py-40 px-4 sm:px-6 lg:px-8 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header: Open Literary Header */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
                DISPATCHES &amp; ESSAYS // INDEX
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              WRITING / NOTES
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Notes and technical write-ups on AI systems, backend architecture, and financial technology.
          </p>
        </motion.div>

        {/* Book-like Editorial Register: Pure Typography on Dark Page (No Card Boxes) */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {writingEntries.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveNote(entry)}
              className="py-12 sm:py-14 group cursor-pointer transition-opacity duration-200 hover:opacity-85 flex flex-col md:flex-row md:items-start justify-between gap-8"
            >
              <div className="max-w-3xl">
                {/* Meta Header */}
                <div className="flex items-center gap-3 text-xs font-mono text-white/40 mb-3">
                  <span className="text-cobalt-electric uppercase tracking-wider font-semibold">
                    0{index + 1} // {entry.category}
                  </span>
                  <span>—</span>
                  <span className="text-[#9299A8] uppercase">
                    {entry.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight group-hover:text-white transition-colors mb-4">
                  {entry.title}
                </h3>

                {/* Summary in comfortable book line-height */}
                <p className="text-base sm:text-lg text-white/70 font-sans leading-relaxed">
                  {entry.summary}
                </p>
              </div>

              {/* Action */}
              <div className="flex items-center gap-2.5 text-xs font-mono text-white/45 group-hover:text-white transition-colors flex-shrink-0 pt-2">
                <span className="uppercase tracking-wider">Read Outline</span>
                <ArrowRight className="w-3.5 h-3.5 text-cobalt-electric group-hover:text-amber group-hover:translate-x-1 transition-all" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Quiet Literary Colophon Note (Pure Text, No Container Box) */}
        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/35">
          <span>ARCHIVE IN PROGRESS // ESSAYS ARE COMPILED FROM ONGOING CODE REVISIONS.</span>
          <span className="text-cobalt-electric">INDEX V1.0</span>
        </div>
      </div>

      {/* Note Topic Modal */}
      <AnimatePresence>
        {activeNote && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-note-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#050505]/90 backdrop-blur-md"
            onClick={() => setActiveNote(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#08090C] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-white/50 mb-1.5">
                    <span className="text-cobalt-electric uppercase tracking-wider">{activeNote.category}</span>
                    <span>•</span>
                    <span className="text-[#9299A8]">{activeNote.status}</span>
                  </div>
                  <h2 id="modal-note-title" className="text-2xl font-bold tracking-tight text-white font-sans">
                    {activeNote.title}
                  </h2>
                </div>

                <button
                  onClick={() => setActiveNote(null)}
                  aria-label="Close Note"
                  className="p-2 text-white/60 hover:text-white rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Premise & Topic Focus */}
              <div className="space-y-6 text-white/80 font-sans text-sm sm:text-base leading-relaxed">
                <div>
                  <div className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    Topic Overview
                  </div>
                  <p className="text-white/80">
                    {activeNote.summary}
                  </p>
                </div>

                {activeNote.inquiryPremise && (
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="text-xs font-mono text-cobalt-electric uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber" />
                      <span>Writing Focus</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#9299A8] leading-relaxed font-sans">
                      {activeNote.inquiryPremise}
                    </p>
                  </div>
                )}

                <div className="pt-4 text-xs font-mono text-white/40">
                  STATUS: THIS NOTE IS CURRENTLY BEING WRITTEN AND COMPILED.
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
                <span>ABHINAV KHOKHAR</span>
                <span className="text-cobalt-electric">PERSONAL ARCHIVE</span>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
