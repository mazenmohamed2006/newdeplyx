import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getDemoUser } from "../../src/auth/session";
import { parseAnalysisSection } from "../../src/data/analysis";
import { projects } from "../../src/data/projects";
import { ProjectPage } from "../../src/pages/projects/projects";

async function ProjectDetails({ params, searchParams }: PageProps<"/projects/[projectId]">) {
  const account = await getDemoUser();
  if (!account) redirect("/login");
  const { projectId } = await params;
  const project = projects.find(({ id }) => id === projectId);
  if (!project) notFound();
  const { view, section } = await searchParams;
  const projectView = view === "analysis" || view === "readiness" || view === "deployments" || view === "environment" ? view : "overview";
  return <ProjectPage accountName={account.name} project={project} view={projectView} analysisSection={parseAnalysisSection(section)} />;
}

export default function ProjectRoute(props: PageProps<"/projects/[projectId]">) {
  return <Suspense><ProjectDetails {...props} /></Suspense>;
}
