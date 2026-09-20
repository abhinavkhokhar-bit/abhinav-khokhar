import React, { useState } from 'react';
import { thinkingPillars, sampleIntersections } from '../data/thinking';
import { Brain, Landmark, Coins, Globe, Cpu } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  psychology: <Brain className="w-5 h-5 text-[#818CF8]" />,
  history: <Landmark className="w-5 h-5 text-amber" />,
  finance: <Coins className="w-5 h-5 text-emerald-400" />,
  geopolitics: <Globe className="w-5 h-5 text-[#93C5FD]" />,
  technology: <Cpu className="w-5 h-5 text-[#60A5FA]" />
};

export const HowIThink: React.FC = () => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('technology');

  const currentPillar = thinkingPillars.find((p) => p.id === selectedPillarId) || thinkingPillars[0];

  return (
    <section id="thinking" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06] overflow-hidden">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-1/4 w-96 h-96 bg-cobalt/[0.04] rounded-full blur-[160px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">HOW I THINK</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              HOW I THINK
            </h2>
          </div>
          <div className="mt-4 md:mt-0 max-w-lg">
            <p className="editorial-serif italic text-2xl sm:text-3xl text-white/90">
              "I like connecting things that are usually studied separately."
            </p>
          </div>
        </div>

        {/* 5 Core Pillars Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {thinkingPillars.map((pillar, idx) => {
            const isSelected = pillar.id === selectedPillarId;
            return (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`p-4 rounded-xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isSelected
                    ? 'liquid-glass border-cobalt/60 bg-cobalt/[0.08] shadow-[0_0_25px_rgba(37,99,235,0.18)]'
                    : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  {iconMap[pillar.id]}
                  <span className="text-[10px] font-mono text-white/40">
                    {isSelected ? '● ACTIVE' : '○'}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-white tracking-wider">{pillar.name}</div>
                  <div className="text-[11px] text-white/50 font-sans mt-0.5 line-clamp-1">
                    {pillar.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Pillar Detail & Synthesis Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-stretch">
          {/* Left Column: Active Pillar Exploration */}
          <div className="lg:col-span-7 liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono text-cobalt-electric uppercase tracking-widest">
                  Discipline Focus
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs font-mono text-[#9299A8]">{currentPillar.name}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {currentPillar.subtitle}
              </h3>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed font-sans mb-6">
                {currentPillar.description}
              </p>

              <div>
                <div className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2.5">
                  Core Inquiries &amp; Areas
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentPillar.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] text-white/80 border border-white/[0.08]"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06] text-xs font-mono text-white/40">
              PURPOSE: DEVELOPING CLEAR MENTAL MODELS FOR BUILDING SYSTEMS
            </div>
          </div>

          {/* Right Column: Intersections & Synthesis */}
          <div className="lg:col-span-5 rounded-2xl liquid-glass border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-cobalt-electric uppercase tracking-widest mb-4">
                Connecting Ideas Across Domains
              </div>

              <div className="space-y-4">
                {sampleIntersections.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                  >
                    <div className="text-[11px] font-mono text-amber uppercase mb-1">
                      {item.disciplines}
                    </div>
                    <div className="text-sm font-semibold text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-xs text-[#9299A8] leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/[0.06] text-xs font-mono text-white/40">
              SYNTHESIS OVER SILOES
            </div>
          </div>
        </div>

        {/* Global Formula Banner */}
        <div className="p-6 sm:p-8 rounded-2xl liquid-glass text-center border border-white/10">
          <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">
            The Intersection
          </span>
          <div className="text-lg sm:text-2xl md:text-3xl font-light text-white/90 font-sans tracking-tight">
            <span className="text-white font-medium">Psychology</span>
            <span className="text-amber/90 font-mono mx-2 sm:mx-3 font-normal">×</span>
            <span className="text-white font-medium">History</span>
            <span className="text-amber/90 font-mono mx-2 sm:mx-3 font-normal">×</span>
            <span className="text-white font-medium">Finance</span>
            <span className="text-amber/90 font-mono mx-2 sm:mx-3 font-normal">×</span>
            <span className="text-white font-medium">Geopolitics</span>
            <span className="text-amber/90 font-mono mx-2 sm:mx-3 font-normal">×</span>
            <span className="text-white font-medium">Technology</span>
          </div>
        </div>
      </div>
    </section>
  );
};
