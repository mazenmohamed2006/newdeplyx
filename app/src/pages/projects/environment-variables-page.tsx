import type { Project } from "../../data/projects";
import { EnvironmentVariableTable } from "../../comp/projects/environment/environment-variable-table";
import { WorkspacePanel } from "../../comp/projects/workspace-panel";

export function EnvironmentVariablesPage({ project }: { project: Project }) {
  return <div className="space-y-5"><header><h2 className="text-xl font-semibold">Environment Variables</h2><p className="mt-1 text-sm text-neutral-600">Configuration keys for {project.name}.</p></header><WorkspacePanel title="Variables" description="Values are hidden. This project preview does not connect to an environment configuration service."><EnvironmentVariableTable /></WorkspacePanel></div>;
}
