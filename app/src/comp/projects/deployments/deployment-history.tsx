import type { Project } from "../../../data/projects";
import { ProjectValue, WorkspacePanel } from "../workspace-panel";

export function DeploymentHistory({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <WorkspacePanel title="Deployment overview" description="Project deployment information.">
        {project.lastDeployment ? <dl className="grid gap-4 sm:grid-cols-3"><ProjectValue label="Status" value={project.status === "ready" ? "Successful" : project.status === "failed" ? "Failed" : project.status === "deploying" ? "Running" : "Not deployed"} /><ProjectValue label="Last deployed" value={project.lastDeployment.label} /><ProjectValue label="Branch" value={project.branch ?? "Not recorded"} /></dl> : <p className="text-sm text-neutral-600">No deployments recorded for this project.</p>}
      </WorkspacePanel>
      <WorkspacePanel title="History" description="Recent deployment records.">
        {project.lastDeployment ? <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-neutral-200 p-4"><div><p className="text-sm font-medium">Latest deployment</p><p className="mt-1 text-xs text-neutral-600">{project.repo} · {project.branch ?? "branch unavailable"}</p></div><span className="text-sm text-neutral-600">{project.lastDeployment.label}</span></div> : <p className="text-sm text-neutral-600">No deployment history is available.</p>}
      </WorkspacePanel>
    </div>
  );
}
