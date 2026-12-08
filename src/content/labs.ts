// Labs content. Edit text here — the Labs section reads from this file.
// Privacy rule: never put IPs, hostnames, usernames, MACs or keys in here.

export type Status = "Active" | "Complete" | "In progress" | "Planned" | "Archived";

export type TopologyVm = { name: string; access: string };

export type Lab = {
  slug: string;
  title: string;
  status: Status;
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: { href: string; label: string } | { private: true };
  topology?: {
    client: string;
    tunnel: string;
    host: { name: string; hardware: string };
    vms: TopologyVm[];
  };
};

export type RoadmapItem = { title: string; summary: string };

export const labs: Lab[] = [
  {
    slug: "proxmox-homelab",
    title: "Proxmox homelab",
    status: "Active",
    summary:
      "My main practice environment: a Dell OptiPlex 7020 running Proxmox VE, hosting attacker, server and Windows VMs that I reach remotely over Tailscale.",
    highlights: [
      "Three VMs on one Proxmox VE host: Kali Linux, Ubuntu Server and Windows 11 (local account).",
      "Kali is reached over RDP (xrdp) and Ubuntu Server over SSH. Tailscale also runs inside the Kali VM.",
      "Lab rule: every RDP session goes through the machine's Tailscale IP.",
      "Documented in a public GitHub repo, with private working notes in Obsidian.",
    ],
    stack: ["Proxmox VE", "Tailscale", "Kali Linux", "Ubuntu Server", "Windows 11", "xrdp", "SSH"],
    repo: { href: "https://github.com/am33k/homelab", label: "am33k/homelab" },
    topology: {
      client: "Remote laptop",
      tunnel: "Tailscale tailnet",
      host: { name: "Proxmox VE", hardware: "OptiPlex 7020 · ~18 GB RAM" },
      vms: [
        { name: "Kali Linux", access: "RDP (xrdp)" },
        { name: "Ubuntu Server", access: "SSH" },
        { name: "Windows 11", access: "local account" },
      ],
    },
  },
];

export const roadmap: RoadmapItem[] = [
  {
    title: "Active Directory attack lab",
    summary:
      "A deliberately vulnerable domain to work through a full attack chain: Kerberoasting, cracking, lateral movement and privilege escalation with BloodHound.",
  },
  {
    title: "Home network hardening",
    summary: "A write-up of hardening my home network, mapped to the CIS Controls.",
  },
];
