import React, { useEffect } from 'react';
import type { Project } from '../data/projects';
import { X, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { ProjectGraphic } from './ProjectGraphic';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#050505]/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#08090C] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cobalt-electric mb-1.5">
              {project.category}
            </div>
            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-sans">
              {project.title}
            </h2>
            <p className="text-sm text-[#9299A8] mt-1 font-sans">{project.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Project Details Modal"
            className="p-2 text-white/60 hover:text-white rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Graphic Overview */}
        <div className="my-6">
          <ProjectGraphic type={project.previewType} />
        </div>

        {/* Technologies */}
        <div className="mb-6">
          <div className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
            Technologies
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-white/80 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Contribution & Verified Status */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-white/45 mb-1">
              My Contribution
            </div>
            <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
              {project.contribution}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-white/45 mb-1">
              Verified Status
            </div>
            <p className="text-xs sm:text-sm text-cobalt-electric font-mono leading-relaxed">
              {project.status}
            </p>
          </div>
        </div>

        {/* Problem Context */}
        <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.07]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9299A8] mb-2">
            <AlertCircle className="w-3.5 h-3.5 text-amber" />
            <span>Problem Context</span>
          </div>
          <p className="text-sm text-white/75 leading-relaxed font-sans">{project.problem}</p>
        </div>

        {/* What Was Built */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9299A8] mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-cobalt-electric" />
            <span>What Was Built &amp; Explored</span>
          </div>
          <ul className="space-y-2 text-sm text-white/75 font-sans">
            {project.whatWasBuilt.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-cobalt-electric font-mono text-xs mt-0.5">0{idx + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
          <span className="text-xs font-mono text-white/45">
            {project.status}
          </span>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium flex items-center gap-2 border border-white/10 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-cobalt hover:bg-cobalt-deep text-white text-xs font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
