import Link from "next/link";
import { DashboardStats, DeploymentAlerts, RecentActivity } from "../../comp/dashboard/dashboard-sections";
import { ProjectList } from "../../comp/dashboard/project-list";
import { projects } from "../../data/projects";

export function DashboardPage() {
  const failedProjects = projects.filter((project) => project.status === "failed");
  const successful = projects.filter((project) => project.status === "ready").length;
  const recentProjects = [...projects]
    .sort((a, b) => (b.lastDeployment?.timestamp ?? "").localeCompare(a.lastDeployment?.timestamp ?? ""))
    .slice(0, 4);

  return (
    <main className="min-h-full bg-neutral-50 px-4 py-6 text-neutral-900 sm:px-7 sm:py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-neutral-600">An overview of your projects and recent deployment activity.</p>
        </header>
        <DeploymentAlerts failedProjects={failedProjects} />
        <DashboardStats total={projects.length} successful={successful} failed={failedProjects.length} />
        <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_17rem]">
          <section aria-labelledby="recent-projects-title" className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 id="recent-projects-title" className="font-semibold">Projects</h2>
              <Link href="/projects" className="text-sm font-medium text-indigo-800 hover:underline">View all projects →</Link>
            </div>
            <ProjectList projects={recentProjects} />
          </section>
          <RecentActivity />
        </div>
      </div>
    </main>
  );
}
