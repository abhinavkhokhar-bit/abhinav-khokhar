export interface ThinkingPillar {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themes: string[];
}

export const thinkingPillars: ThinkingPillar[] = [
  {
    id: "ai",
    name: "AI SYSTEMS",
    subtitle: "Grounded retrieval, tool use, and deterministic fallbacks.",
    description:
      "Designing AI workflows where models synthesize and retrieve context while schemas, SQL queries, and verification layers enforce correctness.",
    themes: [
      "Semantic Vector Search",
      "Schema-Validated Tool Use",
      "Deterministic Fallbacks",
      "Evidence Grounding"
    ]
  },
  {
    id: "backend",
    name: "BACKEND",
    subtitle: "Memory-safe APIs, concurrency, and service boundaries.",
    description:
      "Building reliable backend services in Rust and Python with explicit error handling, strict input validation, and clear tenant isolation.",
    themes: [
      "Rust (Axum) Gateways",
      "Python (FastAPI) Services",
      "API & Auth Boundaries",
      "Predictable Failure Modes"
    ]
  },
  {
    id: "fintech",
    name: "FINTECH",
    subtitle: "Reconciliation, auditability, and financial workflows.",
    description:
      "Exploring financial software engineering where precision, traceability, and deterministic calculation matter more than unverified automation.",
    themes: [
      "Ledger Reconciliation",
      "Auditability & Provenance",
      "Financial Data Pipelines",
      "Risk-Aware Automation"
    ]
  },
  {
    id: "databases",
    name: "DATABASES",
    subtitle: "Hybrid SQL, native vector search, and Row-Level Security.",
    description:
      "Treating the database as the source of truth—combining relational integrity, native vector indexing, and database-enforced multi-tenancy.",
    themes: [
      "IBM Db2 Vector Search",
      "PostgreSQL FORCE RLS",
      "Forward-Only Migrations",
      "Query Determinism"
    ]
  },
  {
    id: "reliability",
    name: "RELIABILITY",
    subtitle: "Automated testing, security hygiene, and clean execution.",
    description:
      "Validating behavior with unit and integration tests, SSRF/PII boundaries, and reproducible build pipelines before shipping.",
    themes: [
      "Automated Test Suites",
      "SSRF & Secret Hygiene",
      "Type Safety & Linting",
      "Reproducible Builds"
    ]
  }
];

export interface IntersectionPoint {
  disciplines: string;
  title: string;
  description: string;
}

export const sampleIntersections: IntersectionPoint[] = [
  {
    disciplines: "AI × Databases",
    title: "Hybrid Vector Search + SQL",
    description:
      "Combining native database vector similarity with deterministic SQL queries keeps financial totals exact while enabling natural-language retrieval."
  },
  {
    disciplines: "Backend × Security",
    title: "Database-Enforced Multi-Tenancy",
    description:
      "Enforcing Row-Level Security and strict server-side validation ensures tenant isolation holds even if application-layer code changes."
  },
  {
    disciplines: "FinTech × AI",
    title: "Verifiable Financial Workflows",
    description:
      "AI in financial systems should surface evidence, highlight mismatches, and fall back to deterministic rules when confidence is low."
  },
  {
    disciplines: "Engineering × Reliability",
    title: "Evidence Over Assumptions",
    description:
      "Typed contracts, automated test suites, and explicit failure handling turn prototypes into dependable software."
  }
];
