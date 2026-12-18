import React from 'react';
import type { ProjectPreviewType } from '../data/projects';

interface ProjectGraphicProps {
  type: ProjectPreviewType;
}

const SCHEMATIC_META: Record<
  ProjectPreviewType,
  { header: string; tag: string; leftFoot: string; rightFoot: string; nodes: [string, string, string] }
> = {
  fintech: {
    header: 'DB2 VECTOR(384) // HYBRID RECONCILIATION',
    tag: 'RUST · FASTAPI · DB2 12.1',
    leftFoot: 'DETERMINISTIC SQL FALLBACK',
    rightFoot: 'IBM DB2HACK 2026 · 7TH PLACE',
    nodes: ['AXUM GATEWAY', 'VECTOR + SQL', 'LEDGER UI'],
  },
  auditor: {
    header: 'PLAYWRIGHT ENGINE // SSRF-BOUNDED CRAWL',
    tag: 'NEXT.JS 14 · GEMINI',
    leftFoot: 'MULTI-VIEWPORT QA + PII REDACTION',
    rightFoot: 'CRYPTOGRAPHIC SHARE',
    nodes: ['CRAWLER', 'DOM + CONSOLE', 'UX REPORT'],
  },
  platform: {
    header: 'DETERMINISTIC ENGINE // FORCE RLS',
    tag: 'RUST · POSTGRESQL 16',
    leftFoot: '3-STATE ELIGIBILITY',
    rightFoot: '14 SQL MIGRATIONS',
    nodes: ['ELIGIBILITY', 'MATCH SCORE', 'EXECUTION'],
  },
  council: {
    header: '7-ADVISOR COUNCIL // EVIDENCE RUBRIC',
    tag: 'NODE.JS ESM · SQLITE',
    leftFoot: 'BYOK + LOCAL MOCK',
    rightFoot: '9/9 BENCHMARKS PASS',
    nodes: ['ROUND 1', 'CHALLENGE', 'VERDICT'],
  },
  realestate: {
    header: 'MULTI-TENANT RLS // BUYER QUALIFICATION',
    tag: 'REACT 19 · SUPABASE',
    leftFoot: 'CONSTRAINT MATCHING',
    rightFoot: '156/156 TESTS PASS',
    nodes: ['QUALIFY 0–100', 'MATCH ENGINE', 'PORTFOLIO'],
  },
  handover: {
    header: 'GIT CORRELATION // EVIDENCE VERIFIER',
    tag: 'FASTAPI · REACT 18',
    leftFoot: 'SECRET SANITIZER',
    rightFoot: 'SHA-GROUNDED CLAIMS',
    nodes: ['GIT INGEST', 'SANITIZE', 'HANDOVER'],
  },
};

export const ProjectGraphic: React.FC<ProjectGraphicProps> = ({ type }) => {
  const meta = SCHEMATIC_META[type];

  return (
    <div className="w-full h-48 sm:h-52 rounded-xl bg-[#08090C] border border-white/10 relative overflow-hidden flex flex-col justify-between p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between text-white/40 border-b border-white/[0.06] pb-2 text-[10px] gap-2">
        <span className="flex items-center gap-1.5 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-cobalt flex-shrink-0" />
          <span className="truncate">{meta.header}</span>
        </span>
        <span className="text-white/50 flex-shrink-0">{meta.tag}</span>
      </div>

      {/* Clean 3-stage pipeline schematic */}
      <div className="relative my-auto py-3 px-1">
        <div className="relative flex items-center justify-between gap-2">
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-px bg-white/15" />
          {meta.nodes.map((node, idx) => (
            <div
              key={node}
              className={`relative z-10 px-2.5 py-2 rounded-lg border text-[10px] tracking-wider text-center ${
                idx === 1
                  ? 'bg-cobalt/15 border-cobalt/50 text-white shadow-[0_0_16px_rgba(37,99,235,0.25)]'
                  : 'bg-[#0D1017] border-white/15 text-white/80'
              }`}
            >
              <span className="block text-[8px] text-white/40 mb-0.5">0{idx + 1}</span>
              <span>{node}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-white/40 border-t border-white/[0.06] pt-2 gap-2">
        <span className="truncate">{meta.leftFoot}</span>
        <span className="text-cobalt-electric font-sans flex-shrink-0">{meta.rightFoot}</span>
      </div>
    </div>
  );
};
