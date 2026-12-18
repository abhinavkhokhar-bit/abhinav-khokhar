export interface NowColumn {
  title: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface NowData {
  lastUpdated: string;
  building: NowColumn;
  learning: NowColumn;
  exploring: NowColumn;
}

export const nowData: NowData = {
  lastUpdated: "Active Focus",
  building: {
    title: "BUILDING",
    items: [
      {
        title: "FinSight AI & Database-First Systems",
        description:
          "Refining hybrid SQL + native vector search architectures after placing 7th out of 5,200+ registrations at IBM Db2Hack 2026.",
      },
      {
        title: "AuditPilot & Real Estate Copilot",
        description:
          "Preparing production deployments with strict SSRF boundaries, PostgreSQL RLS, and deterministic fallbacks.",
      },
      {
        title: "HackForge AI & RelayPoint",
        description:
          "Hardening Rust/Axum domain engines, Linux CI pipelines, and evidence-grounded developer tools.",
      },
    ],
  },
  learning: {
    title: "LEARNING",
    items: [
      {
        title: "B.Tech CSE (AI/ML) Foundations",
        description:
          "Building core computer science rigor in algorithms, data structures, linear algebra, and systems programming.",
      },
      {
        title: "Database Internals & Multi-Tenancy",
        description:
          "Studying PostgreSQL Row-Level Security, IBM Db2 vector indexing, and transaction-safe backend design.",
      },
      {
        title: "Memory-Safe Backend Engineering",
        description:
          "Practicing Rust with Axum and SQLx alongside Python FastAPI services for reliable API boundaries.",
      },
    ],
  },
  exploring: {
    title: "EXPLORING",
    items: [
      {
        title: "Deterministic Grounding for AI",
        description:
          "Designing architectures where LLMs synthesize context while SQL, schemas, and verifiers enforce correctness.",
      },
      {
        title: "FinTech Infrastructure",
        description:
          "Studying ledger reconciliation, auditability, and low-latency financial data pipelines.",
      },
      {
        title: "Building & Monetizing AI Products",
        description:
          "Exploring how to turn focused software solutions into sustainable, value-creating technology businesses.",
      },
    ],
  },
};
