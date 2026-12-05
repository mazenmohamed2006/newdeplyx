import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getDemoUser } from "../src/auth/session";
import { ProjectsPage } from "../src/pages/projects/projects";

async function ProjectResults({ searchParams }: PageProps<"/projects">) {
  if (!(await getDemoUser())) redirect("/login");
  const { q } = await searchParams;
  return <ProjectsPage query={typeof q === "string" ? q.slice(0, 120) : ""} />;
}

export default function ProjectsRoute(props: PageProps<"/projects">) {
  return <Suspense><ProjectResults {...props} /></Suspense>;
}
