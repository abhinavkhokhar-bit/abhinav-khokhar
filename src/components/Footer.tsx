import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { motion, useReducedMotion } from 'framer-motion';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const copyEmail = () => {
    if (!siteConfig.socials.email) return;
    navigator.clipboard.writeText(siteConfig.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="connect" className="pt-32 sm:pt-48 pb-16 px-4 sm:px-6 lg:px-8 bg-transparent relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Architectural Connect Composition */}
        <div className="max-w-4xl mb-24 sm:mb-32">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt shadow-[0_0_6px_rgba(37,99,235,0.6)]" />
            <span className="text-xs font-mono tracking-widest text-[#9299A8] uppercase">
              WHERE NEXT? // CONNECT
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white font-sans uppercase mb-8">
            LET'S CONNECT
          </h2>

          <p className="text-lg sm:text-xl text-[#9299A8] font-sans leading-relaxed mb-12 max-w-2xl">
            Open to conversations on AI-powered products, technology ventures, financial software infrastructure, and fintech or backend engineering opportunities.
          </p>

          {/* Direct Typographic Links Array (No Card Boxes) */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-8 border-t border-white/[0.08]">
            {/* Email */}
            {siteConfig.socials.email && (
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${siteConfig.socials.email}`}
                  className="text-base sm:text-lg font-mono text-white hover:text-cobalt-electric transition-colors flex items-center gap-2 group"
                >
                  <Mail className="w-4 h-4 text-[#9299A8] group-hover:text-cobalt-electric transition-colors" />
                  <span>{siteConfig.socials.email}</span>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-cobalt-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 text-white/40 hover:text-white transition-colors"
                  title="Copy email address"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}

            {/* GitHub */}
            {siteConfig.socials.github && (
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-mono text-white hover:text-cobalt-electric transition-colors flex items-center gap-2 group"
              >
                <GithubIcon className="w-4 h-4 text-[#9299A8] group-hover:text-cobalt-electric transition-colors" />
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-cobalt-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            )}

            {/* LinkedIn */}
            {siteConfig.socials.linkedin && (
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-mono text-white hover:text-cobalt-electric transition-colors flex items-center gap-2 group"
              >
                <LinkedinIcon className="w-4 h-4 text-[#9299A8] group-hover:text-cobalt-electric transition-colors" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-cobalt-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            )}
          </div>
        </div>

        {/* Cinematic Film-Ending Name Watermark with Smooth Gradient Fade */}
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 15 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="my-16 select-none overflow-hidden text-center w-full relative flex items-center justify-center"
        >
          <div
            className="text-[12vw] lg:text-[8.5rem] font-bold tracking-tightest leading-none text-white/[0.08] hover:text-white/[0.14] transition-colors uppercase font-sans whitespace-nowrap pointer-events-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
            }}
          >
            ABHINAV KHOKHAR
          </div>
        </motion.div>

        {/* Bottom Minimal Copyright & Semantic Nav */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/35">
          <div>
            © {new Date().getFullYear()} ABHINAV KHOKHAR
          </div>
          <div className="flex items-center gap-6 text-white/45">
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
