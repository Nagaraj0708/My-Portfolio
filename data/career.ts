export interface CareerJob {
  company: string;
  role: string;
  period: string;
  /** Starting year. */
  year: string;
  note: string;
  highlights: string[];
}

/** Source: public/Nagaraj Resume.pdf. Keep the two in step. */
export const careerJobs: readonly CareerJob[] = [
  {
    company: "I-Net Secure Labs",
    role: "Software Developer, Front End",
    period: "Nov 2025 – now",
    year: "2025",
    note: "Building Corpzee: a multi-tenant portal with flight and hotel booking.",
    highlights: ["Rising Star Award 2026", "CI/CD and UAT releases"],
  },
  {
    company: "Direct clients",
    role: "Freelance Software Developer",
    period: "Apr 2023 – Nov 2025",
    year: "2023",
    note: "Clinical records, HR, inventory and e-commerce, each taken from requirements to the server it runs on.",
    highlights: ["4 applications delivered", "40% less deployment time"],
  },
  {
    company: "Foxconn",
    role: "Technician and Quality Leader",
    period: "Aug 2021 – Apr 2023",
    year: "2021",
    note: "Led an iPhone 11 assembly line, using 6S and Kaizen to improve production efficiency.",
    highlights: ["2 promotions in the first year"],
  },
  {
    company: "Eminence",
    role: "Site Technician",
    period: "Apr – Aug 2021",
    year: "2021",
    note: "Tested telecom equipment, prepared site blueprints and checked backup power systems.",
    highlights: ["Telecom field work"],
  },
];
