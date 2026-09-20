export interface WritingEntry {
  id: string;
  title: string;
  category: string;
  status: "In Progress" | "Upcoming" | "Draft";
  summary: string;
  inquiryPremise?: string;
}

export const writingEntries: WritingEntry[] = [
  {
    id: "software-leverage",
    title: "On Software Levers and Conceptual Density",
    category: "Software & Systems",
    status: "In Progress",
    summary:
      "Observations on building tools with high conceptual leverage, focusing on clean composable abstractions over feature proliferation.",
    inquiryPremise:
      "Examining how true software leverage comes from orthogonal, high-density primitives that compose simply, and how AI tooling shifts the builder's bottleneck from writing syntax to conceptual coherence."
  },
  {
    id: "connecting-disciplines",
    title: "Why Builders Should Study Economics and History",
    category: "Thinking & Models",
    status: "In Progress",
    summary:
      "Why engineering judgment is sharpened when grounded in an understanding of human incentives, historical technological shifts, and capital allocation.",
    inquiryPremise:
      "Exploring how software systems operate within human institutions and market constraints, and why studying historical infrastructure transitions provides perspective on current AI shifts."
  },
  {
    id: "interfaces-and-thought",
    title: "Tools for Thought: Moving Beyond Static Input",
    category: "Computer Interaction",
    status: "Upcoming",
    summary:
      "Notes on designing interactive interfaces that encourage active spatial reasoning rather than passive consumption.",
    inquiryPremise:
      "Investigating reactive interfaces, mathematical visual environments, and software that amplifies human agency."
  },
  {
    id: "dispatches-systems",
    title: "Dispatches on AI, Products & Systems",
    category: "Dispatches",
    status: "Upcoming",
    summary:
      "Ongoing field notes on building software, evaluating AI models, and observing technological shifts.",
    inquiryPremise:
      "Working notes and observations compiled as software prototypes and experiments develop."
  }
];
