import projectsJson from "../../projects-data.json";
import experiencesJson from "../../experience-data.json";
import educationsJson from "../../educations-data.json";
import techStacksJson from "../../techstacks-data.json";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  techStacks: string[];
  difficulty: string;
  url: {
    repo?: string;
    live?: string;
  };
  repoPrivate?: boolean;
  img: string;
  status: "live" | "draft";
  label?: string;
  archived?: boolean;
  order: number;
}

export interface PortfolioExperience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string | null;
  isCurrentJob: boolean;
  location: string;
  skills: string[];
  order: number | string;
  status: "active" | "inactive";
}

export interface PortfolioEducation {
  id: string;
  institution: string;
  degree: string;
  field: string;
  description?: string | null;
  startDate: string;
  endDate?: string | null;
  isCurrentlyStudying: boolean;
  location: string;
  gpa?: string;
  achievements?: string[];
  order: number;
  status: "active" | "inactive";
}

export interface PortfolioTechStack {
  id: string;
  name: string;
  icon: string;
  category: string;
  status: "active" | "inactive";
  order: number;
}

const allProjects = projectsJson as unknown as PortfolioProject[];
const allExperiences = experiencesJson as unknown as PortfolioExperience[];
const allEducations = educationsJson as unknown as PortfolioEducation[];
const allTechStacks = techStacksJson as unknown as PortfolioTechStack[];

const byOrder = <T extends { order: number | string }>(items: T[]) =>
  [...items].sort((a, b) => Number(a.order) - Number(b.order));

export const liveProjects = byOrder(
  allProjects.filter((project) => project.status === "live" && !project.archived)
);

export const archivedProjects = byOrder(
  allProjects.filter((project) => project.archived)
);

export const activeExperiences = byOrder(
  allExperiences.filter((experience) => experience.status === "active")
);

export const activeEducations = [...allEducations]
  .filter((education) => education.status === "active")
  .sort(
    (a, b) =>
      Number(a.order) - Number(b.order) ||
      new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );

export const activeTechStacks = [...allTechStacks]
  .filter((tech) => tech.status === "active")
  .sort((a, b) => Number(a.order) - Number(b.order));

export const TECH_CATEGORY_LABELS: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  devops: "DevOps & Tools",
  mobile: "Mobile",
  design: "Design",
  other: "AI & Other",
};

export const TECH_CATEGORY_ORDER = [
  "frontend",
  "backend",
  "database",
  "devops",
  "mobile",
  "design",
  "other",
];

export function groupTechStacks(techStacks: PortfolioTechStack[]) {
  const groups = new Map<string, PortfolioTechStack[]>();

  for (const tech of techStacks) {
    const category = tech.category || "other";
    groups.set(category, [...(groups.get(category) || []), tech]);
  }

  const orderedCategories = [
    ...TECH_CATEGORY_ORDER.filter((category) => groups.has(category)),
    ...Array.from(groups.keys()).filter(
      (category) => !TECH_CATEGORY_ORDER.includes(category)
    ),
  ];

  return orderedCategories.map((category) => ({
    category,
    label: TECH_CATEGORY_LABELS[category] || category,
    items: groups.get(category) || [],
  }));
}

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMonthYear(value?: string | null) {
  if (!value) return "";
  return monthYearFormatter.format(new Date(value));
}

export function formatDateRange(
  startDate: string,
  endDate: string | null | undefined,
  isCurrent: boolean
) {
  return `${formatMonthYear(startDate)} - ${
    isCurrent || !endDate ? "Present" : formatMonthYear(endDate)
  }`;
}

export function splitDescription(description: string) {
  if (!description) return [];
  const lines = description
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length > 1) return lines;

  return description
    .split(/(?<=\.)\s+(?=[A-Z])/)
    .map((line) => line.trim())
    .filter(Boolean);
}
