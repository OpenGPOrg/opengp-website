export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly linkedin?: string;
  readonly github?: string;
}

export const SUPERVISOR = {
  name: "Dr. Adeesha Wijayasiri",
  role: "Project Supervisor",
} as const;

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: "Pratheep S.",
    role: "Researcher & Engineer",
    linkedin: "https://www.linkedin.com/in/pratheep-srikones",
    github: "https://github.com/Pratheep-Srikones",
  },
  {
    name: "Sirithar R.",
    role: "Researcher & Engineer",
    linkedin: "https://www.linkedin.com/in/rahavi-sirithar-a2a507292",
    github: "https://github.com/RahaviSiri",
  },
  {
    name: "Suriya G.",
    role: "Researcher & Engineer",
    linkedin: "https://www.linkedin.com/in/suriyasg",
    github: "https://github.com/suriyasg",
  },
  {
    name: "Vithurshan S.",
    role: "Researcher & Engineer",
    linkedin: "https://www.linkedin.com/in/vithurshan-sivanathan-60b205241",
    github: "https://github.com/VithurshanS",
  },
];
