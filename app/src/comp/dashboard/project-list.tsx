import Image from "next/image";
import Link from "next/link";
import { projectHref, type Project, type ProjectStatus } from "../../data/projects";

const statusStyles: Record<ProjectStatus, { label: string; className: string }> = {
  ready: { label: "Ready", className: "bg-emerald-50 text-emerald-800" },
  deploying: { label: "Deploying", className: "bg-indigo-50 text-indigo-800" },
  failed: { label: "Failed", className: "bg-red-50 text-red-800" },
  not_deployed: { label: "Not deployed", className: "bg-neutral-100 text-neutral-700" },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const { label, className } = statusStyles[status];
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>{label}</span>;
}

export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="space-y-2">
      {projects.map((project) => (
        <li key={project.id}>
          <Link
            href={projectHref(project)}
            className="grid gap-2 rounded-lg border border-neutral-200 bg-white p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/40 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{project.name}</p>
              <p className="mt-1 truncate font-mono text-xs text-neutral-600">{project.repo}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 sm:gap-4">
              <ProjectStatusBadge status={project.status} />
              <span>{project.lastDeployment?.label ?? "Not deployed"}</span>
              <Image src="/landing/arrowright.svg" alt="" width={20} height={20} className="ml-auto sm:ml-0" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
