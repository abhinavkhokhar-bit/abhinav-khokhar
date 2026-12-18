import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Achievement } from './components/Achievement';
import { SelectedWork } from './components/SelectedWork';
import { HowIThink } from './components/HowIThink';
import { IdeasExperiments } from './components/IdeasExperiments';
import { Now } from './components/Now';
import { WritingNotes } from './components/WritingNotes';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { SiteAtmosphere } from './components/SiteAtmosphere';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5] selection:bg-cobalt/30 selection:text-[#F5F5F5] font-sans antialiased overflow-x-hidden">
      {/* Site-Wide Cinematic Technological Atmospheric Environment (Fixed z-0) */}
      <SiteAtmosphere />

      {/* Subtle Technical Grid Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-4"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`h-full border-r border-cobalt/[0.035] ${
              i >= 4 ? 'hidden sm:block' : ''
            } ${i >= 6 ? 'hidden lg:block' : ''}`}
          />
        ))}
      </div>

      {/* Persistent Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <Achievement />
        <SelectedWork />
        <HowIThink />
        <IdeasExperiments />
        <Now />
        <WritingNotes />
        <About />
      </main>

      {/* Connect & Editorial Footer */}
      <Footer />
    </div>
  );
}

export default App;
