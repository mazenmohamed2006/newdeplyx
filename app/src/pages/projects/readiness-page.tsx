import type { Project } from "../../data/projects";
import { ReadinessAssessment } from "../../comp/projects/readiness/readiness-assessment";

export function ReadinessPage({ project }: { project: Project }) {
  return <div className="space-y-5"><header><h2 className="text-xl font-semibold">Deployment readiness</h2><p className="mt-1 text-sm text-neutral-600">Review this project’s readiness before deploying.</p></header><ReadinessAssessment project={project} /></div>;
}
