export type ProjectStatus = "ready" | "deploying" | "failed" | "not_deployed";

export type Project = {
  id: string;
  name: string;
  repo: string;
  status: ProjectStatus;
  tech?: string;
  branch?: string;
  lastDeployment?: { timestamp: string; label: string };
};

export const projects: readonly Project[] = [
  {
    id: "team-wiki",
    name: "Team Wiki",
    repo: "northwind-labs/team-wiki",
    status: "ready",
    tech: "Vue",
    branch: "main",
    lastDeployment: {
      timestamp: "2026-01-05T11:58:00Z",
      label: "2 min ago"
    }
  },
  {
    id: "storefront",
    name: "Storefront",
    repo: "ahmed-ashraf/storefront",
    status: "failed",
    tech: "Next.js",
    branch: "main",
    lastDeployment: {
      timestamp: "2026-01-05T11:42:00Z",
      label: "18 min ago"
    }
  },
  {
    id: "portfolio",
    name: "Portfolio",
    repo: "ahmed-ashraf/portfolio-site",
    status: "ready",
    tech: "React",
    branch: "main",
    lastDeployment: {
      timestamp: "2026-01-05T09:00:00Z",
      label: "3 hours ago"
    }
  },
  {
    id: "notes-api",
    name: "Notes API",
    repo: "ahmed-ashraf/notes-api",
    status: "ready",
    tech: "Node.js",
    branch: "develop",
    lastDeployment: {
      timestamp: "2026-01-04T12:00:00Z",
      label: "yesterday"
    }
  },
  {
    id: "landing-flask",
    name: "Launch Page",
    repo: "northwind-labs/launch-page",
    status: "not_deployed",
    tech: "Python",
    branch: "main"
  },
  {
    id: "blog",
    name: "Engineering Blog",
    repo: "northwind-labs/eng-blog",
    status: "ready",
    tech: "Astro",
    branch: "main",
    lastDeployment: {
      timestamp: "2025-12-30T12:00:00Z",
      label: "6 days ago"
    }
  }
];

export function projectHref(project: Pick<Project, "id">) {
  return `/projects/${encodeURIComponent(project.id)}`;
}

export const recentActivity = [
  {
    id: "activity-team-wiki-completed-2",
    kind: "completed",
    text: "Deployment completed",
    project: "Team Wiki",
    at: "2026-01-05T11:59:20Z",
    label: "just now"
  },
  {
    id: "activity-team-wiki-completed-1",
    kind: "completed",
    text: "Deployment completed",
    project: "Team Wiki",
    at: "2026-01-05T11:59:10Z",
    label: "just now"
  },
  {
    id: "activity-team-wiki-started",
    kind: "started",
    text: "Deployment started",
    project: "Team Wiki",
    at: "2026-01-05T11:58:00Z",
    label: "2 min ago"
  }
] as const;

export function filterProjects(projects: readonly Project[], query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return projects.filter((project) => {
    const nameAndRepository = `${project.name} ${project.repo}`.toLowerCase();
    return terms.every((term) => nameAndRepository.includes(term));
  });
}
