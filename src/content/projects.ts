// Earlier development work: compact list, one line each. Wording matches the public resume.
// Repos for these are private, so no links.

export type DevProject = { name: string; note?: string; summary: string; stack: string };

export const earlierProjects: DevProject[] = [
  {
    name: "TaskFlow",
    summary: "Trello-style task manager with drag-and-drop boards and JWT/bcrypt authentication.",
    stack: "React · Node.js · Express · MongoDB",
  },
  {
    name: "Weather Data REST API",
    note: "Group project",
    summary: "Web API with relational data, the repository pattern and Swagger documentation.",
    stack: "C# · ASP.NET Core 8 · EF Core · MySQL",
  },
  {
    name: "Automated Business Analytics Dashboard",
    summary: "Data pipeline and interactive dashboard with automated PDF reports.",
    stack: "Python · Pandas · Plotly Dash",
  },
  {
    name: "NASA Space Apps Challenge 2024",
    note: "Top 15 at Centennial",
    summary: "Interactive solar-system visualization built at the hackathon.",
    stack: "React · Node.js",
  },
];
