import React from 'react';

interface ProjectGraphicProps {
  type: 'railway' | 'geometry' | 'knowledge';
}

export const ProjectGraphic: React.FC<ProjectGraphicProps> = ({ type }) => {
  if (type === 'railway') {
    return (
      <div className="w-full h-48 sm:h-52 rounded-xl bg-[#08090C] border border-white/10 relative overflow-hidden flex flex-col justify-between p-4 font-mono text-xs select-none">
        {/* Top corridor label */}
        <div className="flex items-center justify-between text-white/40 border-b border-white/[0.06] pb-2 text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
            CORRIDOR SCHEMATIC // BLOCK OPERATIONS
          </span>
          <span className="text-white/50">OPERATIONS CONCEPT</span>
        </div>

        {/* Conceptual railway block tracks */}
        <div className="relative my-auto py-4">
          {/* Track 1 */}
          <div className="relative h-1 bg-white/15 w-full mb-8">
            <div className="absolute inset-x-0 -top-4 flex justify-between px-2 text-[9px] text-white/30">
              <span>BLOCK 1</span>
              <span>BLOCK 2</span>
              <span>BLOCK 3</span>
              <span>BLOCK 4</span>
            </div>
            {/* Block separators */}
            <div className="absolute left-1/4 -top-1.5 w-px h-4 bg-white/30" />
            <div className="absolute left-2/4 -top-1.5 w-px h-4 bg-white/30" />
            <div className="absolute left-3/4 -top-1.5 w-px h-4 bg-white/30" />

            {/* Train token */}
            <div className="absolute -top-2 left-[30%] -translate-x-1/2 flex items-center gap-1">
              <div className="h-4 px-2 bg-cobalt text-[9px] text-white rounded font-medium flex items-center shadow-[0_0_12px_rgba(37,99,235,0.45)]">
                TRAIN A
              </div>
            </div>

            {/* Restrained Amber Signal Node */}
            <div className="absolute -top-1 left-[52%] w-2 h-2 rounded-full bg-amber shadow-[0_0_6px_rgba(245,158,11,0.65)]" />
          </div>

          {/* Track 2 */}
          <div className="relative h-1 bg-white/15 w-full">
            <div className="absolute left-1/4 -top-1.5 w-px h-4 bg-white/30" />
            <div className="absolute left-2/4 -top-1.5 w-px h-4 bg-white/30" />
            <div className="absolute left-3/4 -top-1.5 w-px h-4 bg-white/30" />

            <div className="absolute -top-2 left-[70%] -translate-x-1/2 flex items-center gap-1">
              <div className="h-4 px-2 bg-white/80 text-black text-[9px] rounded font-medium flex items-center">
                TRAIN B
              </div>
            </div>
          </div>
        </div>

        {/* Bottom indicator */}
        <div className="flex items-center justify-between text-[10px] text-white/40 border-t border-white/[0.06] pt-2">
          <span>DISPATCH DECISION SUPPORT</span>
          <span className="text-cobalt-electric font-sans">SCHEDULING &amp; VISUALIZATION</span>
        </div>
      </div>
    );
  }

  if (type === 'geometry') {
    return (
      <div className="w-full h-48 sm:h-52 rounded-xl bg-[#08090C] border border-white/10 relative overflow-hidden flex flex-col justify-between p-4 font-mono text-xs select-none">
        <div className="flex items-center justify-between text-white/40 border-b border-white/[0.06] pb-2 text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
            GEOMETRIC CANVAS // 3D CONCEPTS
          </span>
          <span className="text-white/50">INTERACTIVE INTERFACE</span>
        </div>

        {/* Geometric coordinate visual */}
        <div className="relative my-auto h-24 flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 200 80" fill="none">
            {/* Coordinate grid lines */}
            <line x1="10" y1="40" x2="190" y2="40" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
            <line x1="100" y1="10" x2="100" y2="70" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />

            {/* Geometric curve & ellipse */}
            <ellipse cx="100" cy="40" rx="55" ry="22" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" />
            <path
              d="M 30,40 Q 65,12 100,40 T 170,40"
              stroke="#2563EB"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Key vertices */}
            <circle cx="100" cy="40" r="3.5" fill="#FFFFFF" />
            <circle cx="100" cy="40" r="1.5" fill="#FBBF24" />
            <circle cx="145" cy="40" r="3" fill="#60A5FA" />
            <circle cx="55" cy="40" r="3" fill="#60A5FA" />
          </svg>
        </div>

        <div className="flex items-center justify-between text-[10px] text-white/40 border-t border-white/[0.06] pt-2">
          <span>SPATIAL MATHEMATICS</span>
          <span className="text-cobalt-electric font-sans">GESTURE &amp; RECOGNITION</span>
        </div>
      </div>
    );
  }

  // Knowledge / Second Brain
  return (
    <div className="w-full h-48 sm:h-52 rounded-xl bg-[#08090C] border border-white/10 relative overflow-hidden flex flex-col justify-between p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between text-white/40 border-b border-white/[0.06] pb-2 text-[10px]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
          KNOWLEDGE TOPOLOGY // NOTES &amp; DECISIONS
        </span>
        <span className="text-white/50">WORKSPACE SYSTEM</span>
      </div>

      <div className="relative my-auto h-24 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 200 80" fill="none">
          {/* Relational edges */}
          <line x1="50" y1="25" x2="100" y2="40" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="150" y1="25" x2="100" y2="40" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="70" y1="62" x2="100" y2="40" stroke="rgba(37,99,235,0.45)" strokeWidth="1" />
          <line x1="135" y1="60" x2="100" y2="40" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="50" y1="25" x2="70" y2="62" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          {/* Central node */}
          <circle cx="100" cy="40" r="7" fill="#2563EB" />

          {/* Connected concept nodes */}
          <circle cx="50" cy="25" r="4.5" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="150" cy="25" r="4.5" fill="#F59E0B" />
          <circle cx="70" cy="62" r="4.5" fill="#60A5FA" />
          <circle cx="135" cy="60" r="4" fill="#FFFFFF" fillOpacity="0.6" />

          <text x="100" y="43" fill="#FFFFFF" fontSize="5" textAnchor="middle" fontWeight="bold">SYNTHESIS</text>
          <text x="50" y="16" fill="rgba(255,255,255,0.6)" fontSize="5" textAnchor="middle">NOTES</text>
          <text x="150" y="16" fill="#FBBF24" fontSize="5" textAnchor="middle">IDEAS</text>
          <text x="70" y="72" fill="rgba(96,165,250,0.9)" fontSize="5" textAnchor="middle">DECISIONS</text>
          <text x="135" y="70" fill="rgba(255,255,255,0.6)" fontSize="5" textAnchor="middle">GOALS</text>
        </svg>
      </div>

      <div className="flex items-center justify-between text-[10px] text-white/40 border-t border-white/[0.06] pt-2">
        <span>ORGANIZATION &amp; RETRIEVAL</span>
        <span className="text-cobalt-electric font-sans">PERSONAL KNOWLEDGE</span>
      </div>
    </div>
  );
};
