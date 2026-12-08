// Site-wide content. Edit text here — components read from this file.

export const site = {
  name: "Ameek Singh",
  location: "Markham, ON",
  email: "singhameek3@gmail.com", // [CONFIRM] Gmail vs custom domain
  links: {
    github: "https://github.com/am33k",
    linkedin: "https://www.linkedin.com/in/ameek-singh-65094a211",
  },
  // Set `available: true` once the PDF is in /public/resume/.
  resume: { href: "/resume/ameek-singh-resume.pdf", available: false },
};

export const nav = [
  { label: "Labs", href: "#labs" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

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
