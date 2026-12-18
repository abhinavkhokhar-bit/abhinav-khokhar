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
  role: "Aspiring Technology Entrepreneur & CS Student · AI Products & FinTech",
  statement:
    "Building technology. Creating businesses. Exploring the future of finance.",
  supportingIdentity: "ENTREPRENEURSHIP · AI PRODUCTS · FINTECH · BACKEND SYSTEMS",
  bio: "I'm a Computer Science student interested in building AI-powered products and technology businesses. I enjoy turning ideas into practical software, exploring business opportunities, and using technology to create real-world value.",
  socials: {
    github: "https://github.com/abhinavkhokhar-bit",
    linkedin: "https://www.linkedin.com/in/abhinav-khokhar-9694b3421/",
    email: "abhinavsinghkhokhar123@gmail.com",
  },
  navLinks: [
    { name: "Achievement", href: "#achievement" },
    { name: "Work", href: "#work" },
    { name: "Thinking", href: "#thinking" },
    { name: "Now", href: "#now" },
    { name: "About", href: "#about" },
    { name: "Connect", href: "#connect" },
  ],
};
