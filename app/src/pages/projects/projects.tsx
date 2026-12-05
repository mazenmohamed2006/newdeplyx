import { AnalysisOverview } from "../../comp/projects/analysis-overview";
import { ProjectStatusBadge } from "../../comp/dashboard/project-list";
import { ProjectsTable } from "../../comp/projects/projects-table";
import { Button } from "../../comp/ui/button";
import type { AnalysisSectionId } from "../../data/analysis";
import { projects, type Project } from "../../data/projects";
import { DeploymentsPage } from "./deployments-page";
import { EnvironmentVariablesPage } from "./environment-variables-page";
import { ReadinessPage } from "./readiness-page";

export function ProjectsPage({ query }: { query: string }) {
  return (
    <main className="min-h-full bg-neutral-50 px-4 py-6 text-neutral-900 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-4">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
            <p className="mt-1 text-sm text-neutral-600">Manage your repositories and deployed applications.</p>
          </div>
          <Button disabled aria-describedby="projects-preview">New Project</Button>
        </header>
        <p id="projects-preview" className="text-xs text-neutral-600">Demo projects. Creation and deployment are unavailable in this preview.</p>
        <ProjectsTable key={query} projects={projects} initialQuery={query} />
      </div>
    </main>
  );
}

export function ProjectPage({ project, view, analysisSection, accountName }: { accountName: string; project: Project; view: "overview" | "analysis" | "readiness" | "deployments" | "environment"; analysisSection: AnalysisSectionId }) {
  if (view === "analysis") return <AnalysisOverview project={project} section={analysisSection} accountName={accountName} />;

  return (
    <main className="min-h-full bg-neutral-50 px-4 py-6 text-neutral-900 sm:p-8">
      <div className="mx-auto max-w-5xl space-y-5">
        <header>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          <p className="mt-2 break-all font-mono text-sm text-neutral-600">{project.repo}</p>
        </header>
        {view === "readiness" && <ReadinessPage project={project} />}
        {view === "deployments" && <DeploymentsPage project={project} />}
        {view === "environment" && <EnvironmentVariablesPage project={project} />}
        {view === "overview" && (
          <section aria-labelledby="overview-title" className="rounded-lg border border-neutral-200 bg-white p-5">
            <h2 id="overview-title" className="font-semibold">Overview</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
              <div><dt className="text-neutral-600">Framework</dt><dd className="mt-1 font-medium">{project.tech ?? "Unknown"}</dd></div>
              <div><dt className="text-neutral-600">Branch</dt><dd className="mt-1 font-medium">{project.branch ?? "Unknown"}</dd></div>
              <div><dt className="text-neutral-600">Last deployment</dt><dd className="mt-1 font-medium">{project.lastDeployment?.label ?? "Not deployed"}</dd></div>
            </dl>
          </section>
        )}
      </div>
    </main>
  );
}
