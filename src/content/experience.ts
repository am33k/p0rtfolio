// Experience content. Wording matches the public resume (scripts/resume/resume.md) — keep them in sync.

export type Role = { title: string; dates: string; bullets: string[] };

export type Job = {
  company: string;
  location: string;
  dates: string;
  roles: Role[];
};

export const experience: Job[] = [
  {
    company: "FixiumX",
    location: "Markham, ON",
    dates: "Mar 2026 – Present",
    roles: [
      {
        title: "Co-Founder & IT Support Specialist",
        dates: "Mar 2026 – Present",
        bullets: [
          "Diagnose and resolve hardware, software, OS, connectivity and peripheral issues for individuals and small businesses, from first assessment to resolution.",
          "Deliver device setup, data transfer, backup and system optimization services.",
          "Set up home and small-business networking and advise clients on hardware, networking equipment and security basics.",
          "Manage service delivery end to end: client communication, scheduling and technical documentation.",
        ],
      },
    ],
  },
  {
    company: "Staples Canada",
    location: "Richmond Hill, ON",
    dates: "Nov 2025 – Present",
    roles: [
      {
        title: "Wireless Consultant (Bell / Virgin Plus)",
        dates: "Nov 2025 – Present",
        bullets: [
          "Set up and troubleshoot iOS and Android devices, including data transfers and mobile connectivity issues.",
          "Recover account access and follow identity-verification and confidentiality procedures.",
          "Translate technical issues into clear options for customers.",
        ],
      },
    ],
  },
  {
    company: "Best Buy Canada",
    location: "Markham, ON",
    dates: "Feb 2023 – Oct 2025",
    roles: [
      {
        title: "Senior Advisor, Computing Department",
        dates: "Feb 2025 – Oct 2025",
        bullets: [
          "Diagnosed hardware and software issues and guided customers through setup, optimization and RAM/SSD upgrades.",
          "Escalated complex cases to Geek Squad and mentored team members on troubleshooting and product knowledge.",
        ],
      },
      {
        title: "Geek Squad In-Store Technician",
        dates: "Sept 2024 – Feb 2025",
        bullets: [
          "Provided in-store and remote support for Windows PCs, laptops, mobile devices and consumer electronics.",
          "Repaired OS failures, performance problems and connectivity issues; performed malware removal and system diagnostics.",
          "Installed RAM and storage upgrades and ran data backup, migration and recovery.",
        ],
      },
      {
        title: "Computing Sales Associate",
        dates: "Feb 2023 – Sept 2024",
        bullets: ["Performed first-level troubleshooting and device setup, escalating complex cases to Geek Squad."],
      },
    ],
  },
];

export const earlierExperience = {
  title: "Team Leader",
  company: "Tim Hortons",
  dates: "Aug 2021 – Feb 2023",
  summary: "Trained new staff, built schedules and ran shift operations in a high-volume environment.",
};
