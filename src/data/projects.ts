export type ProjectPreviewType =
  | "fintech"
  | "auditor"
  | "platform"
  | "council"
  | "realestate"
  | "handover";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  technologies: string[];
  contribution: string;
  status: string;
  problem: string;
  whatWasBuilt: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: ProjectPreviewType;
}

export const projects: Project[] = [
  {
    id: "finsight-ai",
    title: "FinSight AI",
    subtitle: "AI-powered financial intelligence & reconciliation platform (IBM Db2Hack 2026 — 7th Place)",
    description:
      "Database-first financial intelligence system combining native IBM Db2 VECTOR(384, FLOAT32) semantic search with deterministic SQL reconciliation and an Axum Rust gateway.",
    category: "FinTech · Database Systems · AI",
    technologies: [
      "IBM Db2 12.1",
      "Rust (Axum)",
      "Python (FastAPI)",
      "LangChain",
      "React",
      "TypeScript",
      "Docker",
    ],
    contribution:
      "Architected the end-to-end system, Db2 schema and vector search pipeline, Rust API gateway, FastAPI AI service, and React dashboard.",
    status: "Verified Hackathon Submission · Public Repo",
    problem:
      "Financial analysts and reconciliation workflows struggle with unstructured ledger narratives where pure LLM queries hallucinate numbers and pure SQL misses semantic matches.",
    whatWasBuilt: [
      "Native IBM Db2 12.1 VECTOR(384, FLOAT32) similarity search paired with deterministic SQL fallback.",
      "Rust (Axum 0.7) API gateway handling session security and request routing.",
      "Python FastAPI AI service with LangChain tool grounding and local ONNX embeddings.",
      "React + TypeScript frontend for ledger inspection, reconciliation, and natural-language querying.",
    ],
    githubUrl:
      "https://github.com/abhinavkhokhar-bit/IBM_Db2_TechX_Project_Submission/tree/submission/finsight-ai/submissions/finsight-ai",
    previewType: "fintech",
  },
  {
    id: "auditpilot",
    title: "AuditPilot",
    subtitle: "Autonomous pre-customer website QA & UX intelligence workspace",
    description:
      "Multi-tenant agency QA platform that runs Playwright browser audits across viewports, detects broken links and runtime errors, and synthesizes UX recommendations with Gemini.",
    category: "Developer Tools · Browser Automation",
    technologies: [
      "Next.js 14",
      "TypeScript",
      "Playwright",
      "PostgreSQL",
      "Gemini API",
      "Zod",
      "Tailwind CSS",
    ],
    contribution:
      "Built the Playwright audit engine, SSRF-bounded crawler, PII redaction/prompt-injection quarantine layer, and multi-tenant agency issue tracker.",
    status: "Functional Prototype · Private Repo (Deployment Pending)",
    problem:
      "Web agencies and product teams ship regressions, broken flows, and mobile layout overflows that manual spot-checks miss before customers encounter them.",
    whatWasBuilt: [
      "Domain-bounded Playwright engine checking HTTP health, console exceptions, failed assets, and multi-viewport overflow.",
      "Cross-audit issue tracker with automated resolution verification and SHA-256 cryptographic share links.",
      "Server-side Gemini UX analysis with PII redaction and deterministic fallback when no API key is configured.",
    ],
    previewType: "auditor",
  },
  {
    id: "hackforge-ai",
    title: "HackForge AI",
    subtitle: "Evidence-first hackathon eligibility & execution intelligence platform",
    description:
      "Full-stack platform pairing a deterministic 3-state eligibility engine and compatibility scoring in Rust with a PostgreSQL 16 FORCE RLS database and Next.js 15 workspace.",
    category: "Backend Systems · Multi-Tenant Security",
    technologies: [
      "Rust (Axum)",
      "PostgreSQL 16",
      "SQLx",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Supabase Auth",
    ],
    contribution:
      "Designed the pure-Rust domain engine, 14 forward-only PostgreSQL RLS migrations, JWT auth middleware, and Next.js App Router frontend.",
    status: "Verified Frontend Typecheck · Public Repo (Linux CI Pending)",
    problem:
      "Competitors waste days building projects for hackathons before discovering disqualifying fine-print rules or losing track of judging deliverables.",
    whatWasBuilt: [
      "Deterministic 3-state eligibility engine (ELIGIBLE, INELIGIBLE, NEEDS_VERIFICATION) with conservative missing-data semantics.",
      "PostgreSQL 16 schema with 14 migrations, composite foreign keys, and FORCE ROW LEVEL SECURITY.",
      "7-route Next.js 15 workspace covering opportunity discovery, compatibility scoring, and sprint execution plans.",
    ],
    githubUrl: "https://github.com/abhinavkhokhar-bit/HackForge-AI",
    previewType: "platform",
  },
  {
    id: "venturecompass",
    title: "VentureCompass",
    subtitle: "Local-first, provider-independent founder intelligence council",
    description:
      "Zero-dependency Node.js ESM application that evaluates startup ideas across seven distinct advisory personas with strict [FACT]/[ASSUMPTION]/[UNKNOWN] evidence tagging.",
    category: "Applied AI · Decision Systems",
    technologies: [
      "Node.js (ESM)",
      "SQLite",
      "BYOK (Gemini / Anthropic / OpenAI)",
      "HTML/CSS/JS",
      "jsPDF",
    ],
    contribution:
      "Adapted and hardened the 3-round council orchestration, evidence-grounding rubric, SQLite backup/restore with SHA-256 verification, and 9-scenario offline benchmark.",
    status: "Local Testing Release · 9/9 Benchmarks Passing",
    problem:
      "Generic AI chat wrappers validate weak startup assumptions with sycophantic praise and ungrounded traction claims.",
    whatWasBuilt: [
      "Seven-advisor council (Strategist, Financial Analyst, Growth, Customer, Scale, Product, Devil's Advocate) with Quick Review, Deep Council, and Execution Review modes.",
      "100-point weighted rubric paired with an independent Evidence Confidence rating.",
      "Zero-cost Local Mock mode passing 9/9 offline benchmark scenarios (51/51 assertions).",
    ],
    previewType: "council",
  },
  {
    id: "real-estate-copilot",
    title: "Real Estate Copilot",
    subtitle: "Multi-tenant buyer qualification & property matching SaaS",
    description:
      "Brokerage workspace combining deterministic 0–100 buyer qualification, hard-constraint property matching, Supabase RLS isolation, and an offline Demo Mode.",
    category: "FinTech / PropTech · Multi-Tenant SaaS",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Supabase (PostgreSQL + RLS + Storage)",
      "Vitest",
    ],
    contribution:
      "Implemented the deterministic lead qualification and property matching engines, Supabase RLS & storage policies, and 156-test Vitest suite.",
    status: "Verified Build & Tests (156/156) · Private Repo",
    problem:
      "High-value brokerage teams lose qualified buyers to fragmented spreadsheets and ungrounded AI lead summaries.",
    whatWasBuilt: [
      "Strict multi-tenant PostgreSQL schema with Row-Level Security and RBAC (owner, admin, agent, viewer).",
      "Deterministic 0–100 qualification and constraint-based property matching persisted to lead_property_matches.",
      "Isolated Demo Mode with synthetic portfolio data and verified production build (11 test files, 156/156 tests passing).",
    ],
    previewType: "realestate",
  },
  {
    id: "relaypoint",
    title: "RelayPoint",
    subtitle: "Evidence-grounded engineering handover platform",
    description:
      "Automated knowledge handover pipeline that ingests Git history and PR context, scrubs secrets deterministically, and verifies AI-synthesized claims against actual commits.",
    category: "Developer Tools · AI Verification",
    technologies: [
      "Python (FastAPI)",
      "SQLite",
      "React 18",
      "TypeScript",
      "Vite",
      "Gemini API (BYOK)",
    ],
    contribution:
      "Built the FastAPI ingestion and sanitizer services, evidence verification layer matching claims to commit SHAs, and React handover viewer.",
    status: "Functional Prototype · Private Repo (Backend Env Recovery)",
    problem:
      "Engineers joining a codebase spend days reconstructing unfinished work from stale docs, while generic AI summaries hallucinate files and intent.",
    whatWasBuilt: [
      "Git commit and PR correlation pipeline with deterministic secret/credential scrubbing.",
      "Evidence verifier flagging any synthesized claim lacking concrete commit SHA or diff backing.",
      "Role-specific Developer and Team Lead views with session-scoped BYOK Gemini key handling.",
    ],
    previewType: "handover",
  },
];
