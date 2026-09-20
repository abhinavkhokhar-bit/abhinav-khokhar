import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Menu, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="liquid-glass rounded-full px-5 py-2.5 flex items-center justify-between transition-all duration-300">
          {/* Brand Name */}
          <a
            href="#"
            className="group flex items-center gap-2.5 text-white tracking-widest text-xs sm:text-sm font-semibold uppercase hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse" />
            <span>{siteConfig.name}</span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-xs text-white/70 hover:text-white hover:bg-white/[0.06] rounded-full transition-all tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Subtle Social Links (only if present) */}
          <div className="hidden md:flex items-center gap-2">
            {siteConfig.socials.github && (
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 text-white/60 hover:text-white hover:bg-white/[0.08] rounded-full transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {siteConfig.socials.linkedin && (
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 text-white/60 hover:text-white hover:bg-white/[0.08] rounded-full transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 text-white/80 hover:text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-cobalt"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Clean Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-50 p-6 rounded-2xl liquid-glass border border-white/10 shadow-2xl bg-[#050505]/95 backdrop-blur-2xl transition-all">
          <div className="flex flex-col gap-2">
            <div className="pb-3 mb-2 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-white/40">Navigation</span>
              <span className="text-xs text-[#9299A8] font-mono">{siteConfig.name}</span>
            </div>

            {siteConfig.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-xs text-cobalt-electric font-mono">→</span>
              </a>
            ))}

            {(siteConfig.socials.github || siteConfig.socials.linkedin) && (
              <div className="pt-4 mt-2 border-t border-white/10 flex items-center gap-3">
                {siteConfig.socials.github && (
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 text-white/70 hover:text-white rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-mono"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {siteConfig.socials.linkedin && (
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 text-white/70 hover:text-white rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-xs font-mono"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
