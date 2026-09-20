import React, { useState } from 'react';
import { writingEntries, type WritingEntry } from '../data/writing';
import { ArrowRight, BookOpen, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const WritingNotes: React.FC = () => {
  const [activeNote, setActiveNote] = useState<WritingEntry | null>(null);

  return (
    <section id="writing" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">DISPATCHES &amp; ESSAYS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              WRITING / NOTES
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Notes, observations, and dispatches across software, AI, and cross-domain ideas.
          </p>
        </div>

        {/* Writing Entry Index */}
        <div className="divide-y divide-white/[0.08]">
          {writingEntries.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setActiveNote(entry)}
              className="py-8 sm:py-10 group cursor-pointer transition-all duration-300 hover:bg-white/[0.015] px-4 -mx-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="max-w-3xl">
                {/* Meta header */}
                <div className="flex items-center gap-3 text-xs font-mono text-white/50 mb-2.5">
                  <span className="text-cobalt-electric uppercase tracking-wider">{entry.category}</span>
                  <span>/</span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.04] text-[11px] text-white/70 border border-white/10">
                    {entry.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-white transition-colors mb-2">
                  {entry.title}
                </h3>

                {/* Summary */}
                <p className="text-sm text-white/70 font-sans leading-relaxed">
                  {entry.summary}
                </p>
              </div>

              {/* Action */}
              <div className="flex items-center gap-2 text-xs font-mono text-white/60 group-hover:text-white transition-colors flex-shrink-0">
                <span className="uppercase tracking-wider">View Topic</span>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cobalt group-hover:bg-cobalt/10 transition-all">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 text-cobalt group-hover:text-amber transition-colors" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Future-Ready Architecture Box */}
        <div className="mt-12 p-6 rounded-2xl liquid-glass border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-cobalt-electric" />
            <div>
              <div className="text-sm font-semibold text-white">Notes &amp; Essays in Progress</div>
              <div className="text-xs text-white/50 font-sans">
                Full technical notes and essays will be published here as they are completed.
              </div>
            </div>
          </div>
          <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
            ARCHIVE IN PROGRESS
          </span>
        </div>
      </div>

      {/* Note Topic Modal */}
      <AnimatePresence>
        {activeNote && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-note-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#050505]/85 backdrop-blur-md"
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
