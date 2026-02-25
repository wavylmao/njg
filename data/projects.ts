export interface ProjectOutcome {
  value: string;
  label: string;
}

export interface ProjectWorkstream {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  clientName: string;
  projectTitle: string;
  tags: string[];
  summary: string;
  heroImage?: string;
  challenge: string;
  approach: string;
  workstreams: ProjectWorkstream[];
  outcomes: ProjectOutcome[];
  learnings: string;
  /** Optional: URL to open the presentation in a new tab. If provided, shown as a link instead of embed. */
  presentationUrl?: string;
  pdfUrl: string;
  disclaimer: string;
}

export const projects: Project[] = [
  {
    slug: "new-york-rangers",
    clientName: "New York Rangers",
    projectTitle: "Strategic Analysis: Fan Engagement & Brand Growth",
    tags: [
      "Sports Marketing",
      "Brand Strategy",
      "Fan Engagement",
      "Revenue Optimization",
    ],
    summary:
      "A comprehensive strategic engagement analyzing fan engagement, brand positioning, and revenue growth opportunities for one of the NHL's most iconic franchises.",
    challenge:
      "The New York Rangers, one of the NHL's original six franchises, operate in one of the most competitive sports and entertainment markets in the world. NJG Consulting was tasked with analyzing the organization's current market position, fan engagement model, and growth trajectory — and identifying strategic opportunities to strengthen the brand's connection to its fanbase through corporate social responsibility (CSR) and sustainability initiatives.",
    approach:
      "Our team deployed a structured, research-first methodology. We began with a comprehensive landscape analysis of the NHL and the broader New York sports market, then conducted targeted research into fan demographics, engagement channels, and competitive positioning. Our findings were synthesized into a strategic framework with prioritized recommendations across three core workstreams.",
    workstreams: [
      {
        title: "Market & Competitive Analysis",
        description:
          "We mapped the Rangers' position within the NYC sports ecosystem, benchmarking against local and league-wide competitors across key brand health and revenue metrics.",
      },
      {
        title: "Fan Engagement Audit",
        description:
          "We evaluated the club's digital presence, in-arena experience, and community programming to identify gaps and opportunities in the fan lifecycle.",
      },
      {
        title: "Strategic Recommendations",
        description:
          "We developed a set of prioritized initiatives spanning digital engagement, partnership strategy, and fan experience innovation — each tied to projected impact and feasibility.",
      },
    ],
    outcomes: [
      { value: "Comprehensive Market Map", label: "Delivered" },
      { value: "Fan Engagement Gap Analysis", label: "Completed" },
      { value: "Prioritized Strategic Roadmap", label: "Presented" },
      { value: "Presentation + Full Report", label: "Delivered" },
    ],
    learnings:
      "This engagement reinforced the importance of balancing quantitative rigor with qualitative insight. The most impactful recommendations came not from the data alone, but from understanding the emotional and cultural dimensions of fandom — particularly in a market as passionate and discerning as New York.",
    presentationUrl: "https://gamma.app/docs/New-York-Rangers-i29xnjoipyelbh5",
    pdfUrl: "/rangers-report.pdf",
    disclaimer:
      "This case study was prepared for academic and demonstration purposes as part of a DECA competitive event. It does not represent a formal engagement with the New York Rangers organization.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
