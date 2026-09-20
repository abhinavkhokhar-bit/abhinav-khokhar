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
        title: "AutoBlock AI Concept",
        description: "Developing operational and scheduling concepts for railway block planning and dispatch decision support."
      },
      {
        title: "MathMesh Interactive Experiments",
        description: "Experimenting with mathematical canvas interactions, visual geometry, and 3D spatial concepts."
      },
      {
        title: "Personal Knowledge Systems",
        description: "Structuring personal workflows for organizing notes, resources, ideas, and decisions."
      }
    ]
  },
  learning: {
    title: "LEARNING",
    items: [
      {
        title: "Software & AI Foundations",
        description: "Deepening practical understanding of software architecture, applied AI, and systems engineering."
      },
      {
        title: "Interface Design & Ergonomics",
        description: "Studying how thoughtful interface patterns make complex technical tools more intuitive to operate."
      },
      {
        title: "System Constraints & Optimization",
        description: "Exploring algorithmic approaches to constraint satisfaction and real-world operational problems."
      }
    ]
  },
  exploring: {
    title: "EXPLORING",
    items: [
      {
        title: "Interdisciplinary Connections",
        description: "Connecting ideas across history, psychology, finance, geopolitics, and technology to better understand complex systems."
      },
      {
        title: "Emerging AI Interaction Patterns",
        description: "Observing how AI capabilities reshape software development workflows and user experience."
      },
      {
        title: "Products, Startups & Incentives",
        description: "Studying market incentives, capital allocation, and what makes software products durable over time."
      }
    ]
  }
};
