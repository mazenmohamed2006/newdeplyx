import { projectHref, type Project } from "./projects";

const statuses: Record<string, "completed" | "failed"> = {
  "team-wiki": "completed",
  storefront: "completed",
  portfolio: "completed",
  "notes-api": "completed",
  blog: "failed",
};

export const analysisPreview = {
  revision: "a91f3c2",
  inspectedFiles: 24,
  completedAt: "2026-01-05T11:42:00Z",
  technologies: ["React", "TypeScript", "Node.js", "Vite"],
  components: [
    { name: "Web application", kind: "Frontend", root: "/", technologies: ["React", "TypeScript", "Vite"] },
    { name: "API service", kind: "Backend", root: "server/", technologies: ["Node.js", "Express", "Prisma"] },
    { name: "Shared UI package", kind: "Shared package", root: "packages/ui/", technologies: ["React"] },
  ],
  findings: [
    {
      title: "Build output is declared, not verified",
      severity: "Review",
      description: "The package manifest declares a build command. The demo analysis records the declaration without running it.",
      path: "package.json",
      evidence: "scripts.build = vite build",
      action: "Review the declared build command before deploying.",
    },
    {
      title: "PostgreSQL schema detected",
      severity: "Info",
      description: "The sample revision contains a Prisma schema targeting PostgreSQL.",
      path: "prisma/schema.prisma",
      evidence: "provider = postgresql",
      action: "Confirm a PostgreSQL resource is available in the target environment.",
    },
    {
      title: "Server entry point could not be confirmed",
      severity: "Review",
      description: "The sample revision contains multiple candidate entry points.",
      path: "server/index.ts",
      evidence: "Express listener",
      action: "Confirm the production start command with the project owner.",
    },
  ],
  limitations: [
    "Component boundaries were inferred from paths and manifests.",
    "Environment references were inspected without reading runtime values.",
    "Build and runtime execution were outside the analysis coverage.",
  ],
} as const;

export function getAnalysisStatus(project: Project) {
  return statuses[project.id] ?? "not_analyzed";
}

export const analysisSections = [
  { id: "overview", label: "Analysis overview", icon: "sparkles" },
  { id: "architecture", label: "Application structure", icon: "analysis-network" },
  { id: "build-runtime", label: "Build and runtime", icon: "server-cog" },
  { id: "relationships", label: "Source relationships", icon: "git-compare" },
  { id: "data", label: "Data resources", icon: "database" },
  { id: "coverage", label: "Analysis coverage", icon: "key" },
  { id: "findings", label: "Findings", icon: "alert-triangle" },
] as const;

export type AnalysisSectionId = typeof analysisSections[number]["id"];

export function parseAnalysisSection(value: string | string[] | undefined | null): AnalysisSectionId {
  return analysisSections.find(({ id }) => id === value)?.id ?? "overview";
}

export function analysisHref(project: Pick<Project, "id">, section: AnalysisSectionId = "overview") {
  const href = `${projectHref(project)}?view=analysis`;
  return section === "overview" ? href : `${href}&section=${section}`;
}
