import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (!siteConfig.socials.email) return;
    navigator.clipboard.writeText(siteConfig.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="connect" className="pt-24 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-transparent relative z-10 border-t border-white/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Connect Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
              <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">CONNECT</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-sans uppercase">
              LET'S CONNECT
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-base sm:text-lg text-[#9299A8] max-w-md font-sans">
            Open to discussing software systems, AI experiments, product ideas, and interesting cross-disciplinary perspectives.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Direct Email Card */}
          {siteConfig.socials.email && (
            <div className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-cobalt-electric uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                    Direct Inbox
                  </span>
                  <Mail className="w-4 h-4 text-white/40" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Electronic Mail</h3>
                <p className="text-xs text-[#9299A8] mb-6 font-sans">
                  Best channel for in-depth conversations, questions, and thoughtful correspondence.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${siteConfig.socials.email}`}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-white text-black font-semibold text-xs text-center hover:bg-white/90 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Compose Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-2.5 rounded-xl liquid-glass text-white/70 hover:text-white border border-white/10 transition-colors"
                  title="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* GitHub Card */}
          {siteConfig.socials.github && (
            <div className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Source Code</span>
                  <GithubIcon className="w-4 h-4 text-white/40" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">GitHub</h3>
                <p className="text-xs text-[#9299A8] mb-6 font-sans">
                  Explore open source repositories, projects, and code experiments.
                </p>
              </div>

              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl liquid-glass text-white font-medium text-xs text-center hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center gap-1.5 group"
              >
                <span>Visit GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cobalt-electric group-hover:text-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          )}

          {/* LinkedIn Card */}
          {siteConfig.socials.linkedin && (
            <div className="liquid-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Network</span>
                  <LinkedinIcon className="w-4 h-4 text-white/40" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">LinkedIn</h3>
                <p className="text-xs text-[#9299A8] mb-6 font-sans">
                  Connect for professional discussions, engineering opportunities, and networking.
                </p>
              </div>

              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl liquid-glass text-white font-medium text-xs text-center hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center gap-1.5 group"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cobalt-electric group-hover:text-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          )}
        </div>

        {/* Massive Editorial Typographic Name Watermark with Artistic Edge Fade */}
        <div className="mt-8 select-none overflow-hidden text-center w-full relative flex items-center justify-center">
          <div
            className="text-[10vw] lg:text-[7.5rem] font-bold tracking-tightest leading-none text-white/[0.1] hover:text-white/[0.18] transition-colors uppercase font-sans whitespace-nowrap pointer-events-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
            }}
          >
            ABHINAV KHOKHAR
          </div>
        </div>

        {/* Bottom Copyright & Semantic Nav */}
        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            © {new Date().getFullYear()} ABHINAV KHOKHAR
          </div>
          <div className="flex items-center gap-4 text-white/50">
            {siteConfig.navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
