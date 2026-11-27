export interface SiteConfig {
  name: string;
  role: string;
  statement: string;
  supportingIdentity: string;
  bio: string;
  socials: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
  navLinks: { name: string; href: string }[];
}

export const siteConfig: SiteConfig = {
  name: "ABHINAV KHOKHAR",
  role: "Software · AI · Products · Ideas",
  statement: "I build software, explore AI, and connect ideas across technology, business and the world.",
  supportingIdentity: "AI · SOFTWARE · PRODUCTS · STARTUPS · IDEAS",
  bio: "I am a BTech CSE student specializing in AI/ML, interested in building software, experimenting with AI, understanding products and businesses, and exploring ideas across technology and the wider world.",
  socials: {
    github: "https://github.com/abhinavkhokhar-bit",
    linkedin: "https://linkedin.com/in/abhinavkhokhar",
    email: "abhinavkhokhar.work@gmail.com",
  },
  navLinks: [
    { name: "Work", href: "#work" },
    { name: "Thinking", href: "#thinking" },
    { name: "Now", href: "#now" },
    { name: "About", href: "#about" },
    { name: "Connect", href: "#connect" },
  ],
};
