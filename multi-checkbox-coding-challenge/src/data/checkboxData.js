export const checkboxData = [
  {
    id: "frontend",
    label: "Frontend",
    children: [
      {
        id: "react",
        label: "React",
        children: [
          { id: "components", label: "Components" },
          { id: "hooks", label: "Hooks" },
          { id: "state-management", label: "State management" },
        ],
      },
      { id: "css", label: "CSS" },
      { id: "accessibility", label: "Accessibility" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    children: [
      { id: "node", label: "Node.js" },
      {
        id: "databases",
        label: "Databases",
        children: [
          { id: "postgresql", label: "PostgreSQL" },
          { id: "mongodb", label: "MongoDB" },
        ],
      },
    ],
  },
  { id: "testing", label: "Testing" },
];
