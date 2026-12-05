import type { Project } from "../../../data/projects";
import { ProjectValue, WorkspacePanel } from "../workspace-panel";

export function ReadinessAssessment({ project }: { project: Project }) {
  const readiness = project.status === "ready" ? "Ready" : project.status === "failed" ? "Blocked" : project.status === "deploying" ? "In progress" : "Not assessed";
  const tone = project.status === "ready" ? "text-emerald-700 bg-emerald-50" : project.status === "failed" ? "text-red-700 bg-red-50" : "text-neutral-700 bg-neutral-100";

  return (
    <div className="space-y-5">
      <WorkspacePanel title="Latest assessment" description="Status from the project workspace demo data.">
        <div className="flex flex-wrap items-center justify-between gap-3"><span className={`rounded-full px-3 py-1 text-sm font-medium ${tone}`}>{readiness}</span><span className="text-sm text-neutral-600">{project.lastDeployment ? `Last deployment ${project.lastDeployment.label}` : "No deployment recorded"}</span></div>
        <dl className="mt-5 grid gap-4 border-t border-neutral-200 pt-4 sm:grid-cols-3"><ProjectValue label="Repository" value={project.repo} /><ProjectValue label="Branch" value={project.branch ?? "Not recorded"} /><ProjectValue label="Framework" value={project.tech ?? "Not detected"} /></dl>
      </WorkspacePanel>
      <WorkspacePanel title="Checks" description="Repository analysis and deployment checks are shown separately when available.">
        <p className="text-sm text-neutral-600">No saved readiness check details are available in this project preview.</p>
      </WorkspacePanel>
    </div>
  );
}
