import Image from "next/image";
import Link from "next/link";
import { projectHref, recentActivity, type Project } from "../../data/projects";

export function DeploymentAlerts({ failedProjects }: { failedProjects: readonly Project[] }) {
  return failedProjects.map((project) => (
    <div key={project.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <div className="flex min-w-0 items-start gap-3">
        <Image src="/workspace-sidebar/alert-triangle.svg" alt="" width={24} height={24} className="shrink-0" />
        <div>
          <p className="text-sm font-semibold text-red-900">Deployment failed · {project.name}</p>
          <p className="mt-1 text-sm text-red-800">The latest deployment could not be completed.</p>
        </div>
      </div>
      <Link href={projectHref(project)} className="rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-900 hover:bg-red-100">
        View details
      </Link>
    </div>
  ));
}

export function DashboardStats({ total, successful, failed }: { total: number; successful: number; failed: number }) {
  const stats = [
    { label: "Total projects", value: total, icon: "folder-git", color: "text-neutral-900" },
    { label: "Successful deployments", value: successful, icon: "check-circle", color: "text-emerald-700" },
    { label: "Requiring attention", value: failed, icon: "alert-triangle", color: "text-red-700" },
  ];

  return (
    <dl className="grid divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map(({ label, value, icon, color }) => (
        <div key={label} className="flex items-center justify-between gap-3 p-4 sm:flex-col sm:items-start xl:flex-row xl:items-center">
          <dt className="flex items-center gap-2 text-sm text-neutral-600">
            <Image src={`/workspace-sidebar/${icon}.svg`} alt="" width={20} height={20} className="shrink-0" />
            {label}
          </dt>
          <dd className={`text-2xl font-semibold tabular-nums ${color}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function RecentActivity() {
  return (
    <section aria-labelledby="activity-title" className="border-t border-neutral-200 pt-5 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-6">
      <h2 id="activity-title" className="font-semibold">Recent activity</h2>
      <ul className="mt-4 space-y-5">
        {recentActivity.map((item) => (
          <li key={item.id} className="flex gap-3">
            <Image src={item.kind === "completed" ? "/workspace-sidebar/check-circle.svg" : "/workspace-sidebar/activity-started.svg"}
              alt="" width={20} height={20} className="mt-0.5 shrink-0" />
            <div className="text-sm">
              <p>{item.text} · <span className="font-medium">{item.project}</span></p>
              <time dateTime={item.at} className="text-xs text-neutral-600">{item.label}</time>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
