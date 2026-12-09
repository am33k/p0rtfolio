// Site-wide content. Edit text here — components read from this file.

// Production URL: set NEXT_PUBLIC_SITE_URL once there's a custom domain; on Vercel it falls back to the
// project's production URL automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Ameek Singh",
  title: "Ameek Singh — IT support, networking and security",
  description:
    "Early-career IT support and networking professional with a software engineering foundation, building hands-on toward security. Proxmox homelab, Geek Squad and FixiumX experience.",
  location: "Markham, ON",
  email: "singhameek3@gmail.com",
  links: {
    github: "https://github.com/am33k",
    linkedin: "https://www.linkedin.com/in/ameek-singh-65094a211",
  },
  // Set `available: true` once the PDF is in /public/resume/.
  resume: { href: "/resume/ameek-singh-resume.pdf", available: true },
};

export const nav = [
  { label: "Labs", href: "#labs" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "My path into IT went through the retail floor: computing sales at Best Buy, then the Geek Squad bench, then Senior Advisor. Today I support my own clients through FixiumX, the IT services startup I co-founded, and help customers with devices and accounts as a Wireless Consultant at Staples.",
    "I have an Advanced Diploma in Software Engineering Technology, and I'm now in Centennial College's Honours Bachelor of IT program, specializing in Computer & Communication Networks. Outside class, I run a Proxmox homelab where I practise and document what I learn.",
    "Where I'm headed: IT support and help desk now, then a SOC or security analyst role, and eventually penetration testing. I'm also increasingly interested in AI security.",
  ],
};

export const contact = {
  lead: "I'm looking for Summer 2027 IT and security internships (in the GTA, across Canada or in the US) and part-time IT support work.",
};

export const hero = {
  status: "Open to Summer 2027 IT and security internships",
  headline: "IT support today.",
  headlineMuted: "Building toward security.",
  intro:
    "I'm Ameek, an early-career IT support and networking professional with a software engineering foundation. I run my own Proxmox homelab and document what I build.",
  primaryCta: { label: "View my labs", href: "#labs" },
  facts: [
    { label: "Now", value: "Co-founder, IT support · FixiumX" },
    { label: "Studying", value: "BIT, Computer and Communication Networks" },
    { label: "Lab", value: "Proxmox VE · Kali · Ubuntu Server · Tailscale" },
  ],
};
