import type { Project } from "../../data/projects";
import { DeploymentHistory } from "../../comp/projects/deployments/deployment-history";

export function DeploymentsPage({ project }: { project: Project }) {
  return <div className="space-y-5"><header><h2 className="text-xl font-semibold">Deployments</h2><p className="mt-1 text-sm text-neutral-600">Deployment history for {project.name}.</p></header><DeploymentHistory project={project} /></div>;
}
