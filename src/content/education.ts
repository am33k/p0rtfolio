// Education and certifications. Certs show only "In progress" or "Planned" until actually earned.
// Keep the degree entry easy to update.
import type { Status } from "./labs";

export const education = [
  {
    credential: "Honours Bachelor of Information Technology",
    focus: "Computer & Communication Networks",
    school: "Centennial College",
    dates: "Sept 2026 – Expected 2030",
    notes: ["Includes a co-op work term."],
  },
  {
    credential: "Advanced Diploma",
    focus: "Software Engineering Technology",
    school: "Centennial College",
    dates: "Sept 2022 – Apr 2025",
    notes: [
      "Coursework in full-stack development, databases, data science, QA/testing and AWS cloud computing (Docker, container deployment).",
      "3.4–3.5 GPA across the final three semesters.",
    ],
  },
];

export const certifications: { name: string; detail?: string; status: Status }[] = [
  { name: "Cisco CCNA", detail: "Networking Academy coursework", status: "In progress" },
  { name: "CompTIA Security+", status: "In progress" },
  { name: "CompTIA Network+", status: "Planned" },
];
