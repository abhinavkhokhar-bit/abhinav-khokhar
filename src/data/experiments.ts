export interface ExperimentTheme {
  id: string;
  title: string;
  category: string;
  status: "Exploration" | "Prototype" | "Concept Note";
  description: string;
  inquiry: string;
  focusKeywords: string[];
}

export const experimentThemes: ExperimentTheme[] = [
  {
    id: "ai-agents-software",
    title: "AI Agents Operating Software",
    category: "AI & Automation",
    status: "Exploration",
    description:
      "Investigating how multimodal models and visual agents can assist with repetitive software workflows and interact with software interfaces.",
    inquiry:
      "How can software interaction models handle visual interface changes and edge cases reliably?",
    focusKeywords: ["AI Agents", "Human-in-the-Loop", "Workflow Automation"]
  },
  {
    id: "mathematical-interfaces",
    title: "Mathematical & Spatial Interfaces",
    category: "Interface Design",
    status: "Prototype",
    description:
      "Exploring interactive canvas concepts and direct-manipulation tools for visualizing geometry and mathematical concepts.",
    inquiry:
      "Can reactive, visual manipulation improve spatial intuition for complex geometric equations?",
    focusKeywords: ["Visual Math", "Canvas Interaction", "Spatial Geometry"]
  },
  {
    id: "personal-knowledge-systems",
    title: "Personal Knowledge Systems",
    category: "Knowledge Management",
    status: "Exploration",
    description:
      "Experimenting with methods to capture, structure, and connect notes, ideas, and decisions across projects over time.",
    inquiry:
      "How do we design personal workspaces that facilitate long-term recall and link project architectures with engineering decisions?",
    focusKeywords: ["Knowledge Graphs", "Information Retrieval", "Note Systems"]
  },
  {
    id: "decision-support-systems",
    title: "Decision-Support Systems",
    category: "Operations & Systems",
    status: "Concept Note",
    description:
      "Exploring interactive systems that assist operators and builders in evaluating operational trade-offs and scheduling constraints.",
    inquiry:
      "How can software present complex decision spaces to operators without overwhelming cognitive bandwidth?",
    focusKeywords: ["Decision Support", "Optimization", "Scheduling"]
  },
  {
    id: "future-product-experiments",
    title: "Future Software & Product Concepts",
    category: "Product & Startups",
    status: "Exploration",
    description:
      "Testing lightweight software prototypes and exploring new product patterns enabled by modern developer tools and AI models.",
    inquiry:
      "What new product experiences become possible as software development and interaction become more flexible?",
    focusKeywords: ["Product Architecture", "Software Experiments", "Prototyping"]
  }
];
