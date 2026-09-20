import React, { useState } from 'react';
import { projects, type Project } from '../data/projects';
import { ProjectGraphic } from './ProjectGraphic';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Code2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export const SelectedWork: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">SELECTED WORK</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              SELECTED WORK
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Projects where I turn ideas into working systems.
          </p>
        </div>

        {/* Project List */}
        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Column: Project Details */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Category */}
                    <div className="flex items-center gap-3 text-xs font-mono text-white/50 mb-3">
                      <span className="text-cobalt-electric uppercase tracking-wider">{project.category}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-white/75 mb-6 font-sans leading-relaxed">
                      {project.description}
                    </p>

                    {/* Focus Areas */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="px-3 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-white/70 border border-white/[0.08]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-white/90 transition-all flex items-center gap-2 group/btn shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                    >
                      <span>Project Details</span>
                      <Layers className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full liquid-glass-pill text-white/80 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>Code</span>
                        <ArrowUpRight className="w-3 h-3 text-white/40" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Visual Schematic Module */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
                    title="Click to view details"
                  >
                    <ProjectGraphic type={project.previewType} />
                    <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-white/40 px-1">
                      <span>SYSTEM SCHEMATIC</span>
                      <span className="text-cobalt-electric flex items-center gap-1 hover:text-amber transition-colors">
                        Details ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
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
