export interface ThinkingPillar {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themes: string[];
}

export const thinkingPillars: ThinkingPillar[] = [
  {
    id: "psychology",
    name: "PSYCHOLOGY",
    subtitle: "How people think, decide and behave.",
    description:
      "Understanding incentives, cognitive habits, decision-making under uncertainty, and how human behavior shapes the way tools and systems are actually adopted in the real world.",
    themes: [
      "Decision-Making & Judgment",
      "Incentives & Motivation",
      "Cognitive Biases & Mental Models",
      "Human-Computer Collaboration"
    ]
  },
  {
    id: "history",
    name: "HISTORY",
    subtitle: "How previous events shape the systems we live in today.",
    description:
      "Examining how technological transitions, institutional adaptations, and infrastructure developments evolved over time to gain perspective on contemporary technological changes.",
    themes: [
      "Evolution of Technology & Infrastructure",
      "Institutional Change & Adaptation",
      "Historical Systems & Coordination",
      "Patterns of Technological Diffusion"
    ]
  },
  {
    id: "finance",
    name: "FINANCE",
    subtitle: "Capital, incentives, markets and resource allocation.",
    description:
      "Studying how capital flows, resource constraints, market mechanisms, and economic incentives determine which ideas and technologies become sustainable systems.",
    themes: [
      "Capital Allocation & Resource Constraints",
      "Market Dynamics & Economic Incentives",
      "Product Economics & Viability",
      "Risk & Uncertainty"
    ]
  },
  {
    id: "geopolitics",
    name: "GEOPOLITICS",
    subtitle: "Power, countries, resources and changing business environments.",
    description:
      "Looking at how geographic realities, global supply chains, international resources, and state policies create the physical and legal environments in which businesses and technology operate.",
    themes: [
      "Global Supply Chains & Infrastructure",
      "Resource Distribution & Energy",
      "Regulatory Environments & Policy",
      "Geographic & Technological Context"
    ]
  },
  {
    id: "technology",
    name: "TECHNOLOGY",
    subtitle: "How new technologies change what is possible.",
    description:
      "Exploring how advances in software architecture, computation, and artificial intelligence expand the boundaries of what can be designed, automated, and built.",
    themes: [
      "Software Architecture & Systems",
      "Artificial Intelligence & Machine Learning",
      "Interactive Tools & Interfaces",
      "Computation as Leverage"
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
    disciplines: "Technology × Psychology",
    title: "Tool Design & Cognitive Agency",
    description:
      "Software interfaces shape how their users reason. Designing effective AI tools requires understanding human attention, cognitive load, and how people interact with automated systems."
  },
  {
    disciplines: "Technology × History",
    title: "Technological Diffusion & Adaptation",
    description:
      "New capabilities rarely transform systems overnight. Studying how previous technologies took time to reshape institutions helps set realistic expectations for current AI transitions."
  },
  {
    disciplines: "Finance × Technology",
    title: "Incentives & Sustainable Engineering",
    description:
      "The survival of any technical architecture ultimately depends on economic sustainability, unit costs, and whether the value created justifies the capital invested."
  },
  {
    disciplines: "Geopolitics × Technology",
    title: "Physical Realities Behind Software",
    description:
      "Software relies on physical datacenters, energy grids, semiconductor manufacturing, and international trade lines, anchoring digital ideas to physical geography."
  }
];
