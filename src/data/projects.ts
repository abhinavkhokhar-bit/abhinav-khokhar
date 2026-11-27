export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  focusAreas: string[];
  problem: string;
  whatWasBuilt: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: "railway" | "geometry" | "knowledge";
}

export const projects: Project[] = [
  {
    id: "autoblock-ai",
    title: "AutoBlock AI",
    subtitle: "AI-powered automatic block planning concept for railway operations",
    description: "An operational concept exploring how algorithmic scheduling and decision support can assist dispatchers with block planning and congestion management in high-density railway corridors.",
    category: "Railway Operations · Optimization",
    focusAreas: [
      "Optimization",
      "Decision Support",
      "Operations",
      "Scheduling",
      "Visualization"
    ],
    problem:
      "Railway dispatchers manage high-density corridors under heavy cognitive load. When unexpected disruptions occur, manual or semi-automated scheduling often leads to conservative line utilization and cascading delays across interconnected tracks.",
    whatWasBuilt: [
      "Concept and logic models for automated block planning across railway track corridors.",
      "Exploration of scheduling heuristics and conflict-detection concepts to assist dispatch decisions.",
      "Visual schematic concepts for tracking train positions, block occupancy, and corridor headway."
    ],
    githubUrl: "https://github.com/abhinavkhokhar-bit",
    previewType: "railway"
  },
  {
    id: "mathmesh",
    title: "MathMesh",
    subtitle: "Interactive mathematical drawing and interface experiment",
    description: "An experimental interface exploring direct manipulation and visual interaction for mathematical drawing, geometric shapes, and 3D spatial concepts.",
    category: "Visual Mathematics · Computer Interaction",
    focusAreas: [
      "Visual Mathematics",
      "Geometry",
      "Computer Interaction",
      "Recognition",
      "3D Mathematical Concepts"
    ],
    problem:
      "Most software interfaces treat mathematical equations as static symbolic text rather than intuitive spatial objects. Bridging the gap between algebraic representations and geometric intuition requires interactive, reactive canvas environments.",
    whatWasBuilt: [
      "Interactive canvas prototype for sketching and manipulating geometric forms.",
      "Interface experiments for visualizing 3D mathematical concepts and coordinate projections.",
      "Exploration of sketch recognition heuristics to translate user inputs into clean geometric primitives."
    ],
    githubUrl: "https://github.com/abhinavkhokhar-bit",
    previewType: "geometry"
  },
  {
    id: "ai-second-brain",
    title: "AI Second Brain",
    subtitle: "Personal knowledge-management system",
    description: "A personal knowledge-management application for organizing notes, projects, ideas, resources, decisions, and goals in one cohesive workspace.",
    category: "Knowledge Systems · Organization",
    focusAreas: [
      "Notes",
      "Projects",
      "Ideas",
      "Resources",
      "Decisions",
      "Goals",
      "Personal Knowledge Organization"
    ],
    problem:
      "Scattered notes across multiple tools often turn into disjointed archives. Connecting ideas across reading notes, ongoing projects, and strategic decisions requires a deliberate structure for long-term recall and synthesis.",
    whatWasBuilt: [
      "Structured workspace architecture for capturing notes, project logs, and reference resources.",
      "System for linking ideas, tracking decision rationales, and reviewing long-term goals.",
      "Exploration of AI-assisted organization to retrieve relevant previous context while working."
    ],
    githubUrl: "https://github.com/abhinavkhokhar-bit",
    previewType: "knowledge"
  }
];
