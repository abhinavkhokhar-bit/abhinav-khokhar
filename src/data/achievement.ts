export interface Achievement {
  id: string;
  event: string;
  placement: string;
  scale: string;
  project: string;
  summary: string;
  technologies: string[];
  githubUrl: string;
}

export const featuredAchievement: Achievement = {
  id: "ibm-db2hack-2026",
  event: "IBM Db2Hack 2026",
  placement: "7th Place",
  scale: "7th position out of 5,200+ registrations",
  project: "FinSight AI",
  summary:
    "Built an AI-powered financial intelligence and reconciliation system backed by native IBM Db2 vector search, deterministic SQL fallback, a Rust API gateway, and a Python/React full-stack architecture.",
  technologies: [
    "IBM Db2 Native Vector Search",
    "Rust",
    "Python",
    "React",
    "AI-Powered Financial Intelligence",
  ],
  githubUrl:
    "https://github.com/abhinavkhokhar-bit/IBM_Db2_TechX_Project_Submission/tree/submission/finsight-ai/submissions/finsight-ai",
};
