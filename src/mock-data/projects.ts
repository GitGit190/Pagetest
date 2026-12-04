export type Project = {
  id: string;
  name: string;
  description: string;
  date: string;
  members: number;
  color: "purple" | "rose" | "sky" | "amber";
};

export const initialProjects: Project[] = [
  {
    id: "design",
    name: "Design tools",
    description:
      "Create visuals and illustrations that bring your product to life.",
    date: "02.06.2022",
    members: 10,
    color: "rose",
  },
  {
    id: "support",
    name: "Premium Support",
    description:
      "Pick a dedicated support team and give customers access to a growing help center.",
    date: "07.08.2022",
    members: 23,
    color: "sky",
  },
  {
    id: "slack",
    name: "Slack Bot",
    description: "Everything gets easier when the team stays connected.",
    date: "30.08.2022",
    members: 11,
    color: "rose",
  },
  {
    id: "developer",
    name: "Developer First",
    description: "Build and ship with tools that make the process simpler.",
    date: "20.06.2022",
    members: 30,
    color: "purple",
  },
  {
    id: "looking",
    name: "Looking great",
    description: "Design the experience your team needs.",
    date: "30.06.2022",
    members: 30,
    color: "amber",
  },
  {
    id: "support-2",
    name: "Premium Support",
    description:
      "Work closely with customers and keep their experience consistent.",
    date: "27.08.2022",
    members: 18,
    color: "sky",
  },
  {
    id: "looking-2",
    name: "Looking great",
    description: "Keep visual work and feedback in one place.",
    date: "20.04.2022",
    members: 20,
    color: "amber",
  },
  {
    id: "design-2",
    name: "Design tools",
    description: "Bring the latest product ideas into the design library.",
    date: "03.08.2022",
    members: 10,
    color: "rose",
  },
];
