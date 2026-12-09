// Skills in honest tiers. No percentages, no stars.

export type SkillTier = { tier: "Proficient" | "Familiar" | "Learning"; blurb: string; skills: string[] };

export const skills: SkillTier[] = [
  {
    tier: "Proficient",
    blurb: "Used regularly, at work and in my own projects.",
    skills: [
      "Hardware and software troubleshooting",
      "Windows 10/11",
      "OS repair and malware removal",
      "Data backup and recovery",
      "iOS and Android support",
      "Git and GitHub",
    ],
  },
  {
    tier: "Familiar",
    blurb: "Used hands-on in my lab, coursework or projects.",
    skills: [
      "Ubuntu Linux and the CLI",
      "Proxmox VE",
      "SSH",
      "Tailscale",
      "TCP/IP",
      "Subnetting",
      "DHCP and DNS",
      "Wireshark",
      "VMware and VirtualBox",
      "Python",
      "JavaScript and React",
      "SQL",
    ],
  },
  {
    tier: "Learning",
    blurb: "Where I'm heading next.",
    skills: ["Wazuh SIEM", "Linux hardening", "Kali Linux", "MITRE ATT&CK", "Active Directory"],
  },
];
