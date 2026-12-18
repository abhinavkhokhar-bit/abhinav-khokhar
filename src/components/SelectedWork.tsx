import React, { useState, useEffect, useRef } from 'react';
import { projects, type Project } from '../data/projects';
import { ProjectGraphic } from './ProjectGraphic';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Code2, Layers, Lock } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export const SelectedWork: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');
      if (!cards.length) return;
      const triggerY = window.innerHeight * 0.45;

      let currentActive = 0;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentActive = idx;
        }
      });

      setActiveProjectIndex(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProject = (index: number) => {
    const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header: Open Editorial Introduction */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 sm:mb-24 pb-8 border-b border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
                01 // EVIDENCE OF WORK
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              SELECTED WORK
            </h2>
          </div>
          <div className="mt-4 md:mt-0 text-left md:text-right">
            <p className="text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
              Six production-patterned systems across AI, backend engineering, fintech, and databases.
            </p>
            <span className="text-[11px] font-mono text-cobalt-electric uppercase tracking-wider block mt-1">
              EXHIBITION // 0{projects.length} WORKING SYSTEMS
            </span>
          </div>
        </motion.div>

        {/* Minimalist Exhibition Status Bar */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-4 pb-6 mb-16 border-b border-white/[0.06] text-xs font-mono">
          <div className="flex items-center gap-3 text-white/50">
            <span className="text-white font-semibold">
              EXHIBIT 0{activeProjectIndex + 1} / 0{projects.length}
            </span>
            <span>—</span>
            <span className="text-cobalt-electric uppercase tracking-wider">
              {projects[activeProjectIndex]?.title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {projects.map((proj, idx) => {
              const isActive = activeProjectIndex === idx;
              return (
                <button
                  key={proj.id}
                  onClick={() => scrollToProject(idx)}
                  className={`transition-all flex items-center gap-2 py-1 ${
                    isActive
                      ? 'text-white font-semibold border-b border-cobalt-electric pb-0.5'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive
                        ? idx === 0
                          ? 'bg-amber shadow-[0_0_6px_rgba(245,158,11,0.6)]'
                          : 'bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]'
                        : 'bg-white/20'
                    }`}
                  />
                  <span>0{idx + 1} // {proj.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Evidence Exhibition: Floating Artifacts in Open Space (NO Card Box Enclosures) */}
        <div className="relative flex flex-col space-y-28 md:space-y-40 lg:space-y-48 pb-20">
          {projects.map((project, index) => {
            const isDominant = activeProjectIndex === index;

            return (
              <motion.article
                key={project.id}
                data-project-card
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative transition-all duration-700 ${
                  isDominant
                    ? 'opacity-100 scale-100'
                    : 'opacity-25 blur-[0.5px] scale-[0.98]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Left Column: Monumental Project Identity & Evidence Narrative */}
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      {/* Category & Exhibition Counter */}
                      <div className="flex items-center gap-3 text-xs font-mono mb-4">
                        <span className="text-cobalt-electric uppercase tracking-widest font-semibold">
                          0{index + 1} // {project.category}
                        </span>
                        {isDominant && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-amber">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                            ACTIVE ARTIFACT
                          </span>
                        )}
                      </div>

                      {/* Monumental Project Name */}
                      <h3 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-5 uppercase font-sans">
                        {project.title}
                      </h3>

                      {/* Supporting Narrative (Secondary to the evidence) */}
                      <p className="text-base sm:text-lg text-white/75 mb-4 font-sans leading-relaxed max-w-xl">
                        {project.description}
                      </p>

                      {/* Contribution & Verified Status */}
                      <div className="mb-5 space-y-1.5 text-xs sm:text-sm font-sans text-white/65 max-w-xl">
                        <p>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-white/45 mr-2">
                            Contribution:
                          </span>
                          {project.contribution}
                        </p>
                        <p>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-white/45 mr-2">
                            Status:
                          </span>
                          <span className="text-cobalt-electric font-mono text-xs">
                            {project.status}
                          </span>
                        </p>
                      </div>

                      {/* Technology Stack Badges */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded text-xs font-mono bg-white/[0.03] text-white/75 border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Inspection Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.08]">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-white/90 transition-all flex items-center gap-2 group/btn shadow-[0_0_20px_rgba(255,255,255,0.12)]"
                      >
                        <span>Examine Details</span>
                        <Layers className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform" />
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-mono flex items-center gap-2 border border-white/10 transition-all"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                          <ArrowUpRight className="w-3 h-3 text-white/40" />
                        </a>
                      ) : (
                        <span className="px-4 py-3 rounded-full bg-white/[0.02] text-white/45 text-xs font-mono flex items-center gap-2 border border-white/[0.06]">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Private / Local Repo</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Column: The Artifact Frame (Visual Evidence on Display) */}
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`text-left w-full cursor-pointer rounded-2xl p-4 sm:p-5 transition-all duration-700 ${
                        isDominant
                          ? 'border border-white/20 bg-[#08090C] shadow-[0_0_50px_rgba(37,99,235,0.16)]'
                          : 'border border-white/[0.06] bg-black/40'
                      }`}
                      aria-label={`Examine details for ${project.title}`}
                    >
                      <ProjectGraphic type={project.previewType} />
                      <div className="mt-3 flex items-center justify-between text-[11px] font-mono px-1">
                        <span className={isDominant ? 'text-cobalt-electric font-semibold' : 'text-white/40'}>
                          {isDominant ? '● EVIDENCE SCHEMATIC' : 'SCHEMATIC PREVIEW'}
                        </span>
                        <span className="text-cobalt-electric flex items-center gap-1 hover:text-amber transition-colors">
                          Examine Schematic ↗
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
