"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { filterProjects, projectHref, type Project, type ProjectStatus } from "../../data/projects";
import { ProjectStatusBadge } from "../dashboard/project-list";
import { Input } from "../ui/input";

const statuses = {
  all: "All statuses",
  ready: "Ready",
  deploying: "Deploying",
  failed: "Failed",
  not_deployed: "Not deployed yet",
};

const selectClass = "h-9 min-w-0 flex-1 rounded-md border border-neutral-300 bg-white px-2.5 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600 sm:flex-none";

function ProjectActions({ project }: { project: Project }) {
  return (
    <details name="project-actions" className="relative w-fit"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
      <summary aria-label={`Actions for ${project.name}`}
        className="grid size-8 cursor-pointer list-none place-items-center rounded-md hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-indigo-600 [&::-webkit-details-marker]:hidden">
        <Image src="/workspace-sidebar/more.svg" alt="" width={16} height={16} />
      </summary>
      <div className="absolute top-full right-0 z-10 mt-1 w-40 rounded-md border border-neutral-200 bg-white p-1 text-sm shadow-md">
        <Link href={projectHref(project)} onClick={(event) => {
          const menu = event.currentTarget.closest("details");
          if (menu) menu.open = false;
        }} className="block rounded px-2 py-1.5 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-indigo-600">
          Open project
        </Link>
        <button type="button" disabled className="block w-full rounded px-2 py-1.5 text-left text-neutral-500">
          {project.status === "not_deployed" ? "Deploy" : "Redeploy"}
        </button>
        <button type="button" disabled className="block w-full border-t border-neutral-100 px-2 py-1.5 text-left text-neutral-500">
          Remove project
        </button>
      </div>
    </details>
  );
}

export function ProjectsTable({ projects, initialQuery }: { projects: readonly Project[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [sort, setSort] = useState<"recent" | "name">("recent");
  const rows = filterProjects(projects, query)
    .filter((project) => status === "all" || project.status === status)
    .sort((a, b) => sort === "name"
      ? a.name.localeCompare(b.name, "en")
      : (b.lastDeployment?.timestamp ?? "").localeCompare(a.lastDeployment?.timestamp ?? ""));

  return (
    <section aria-label="Project list" className="rounded-lg border border-neutral-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-3 py-3 sm:px-4">
        <div className="relative w-full sm:w-64">
          <Image src="/workspace-sidebar/search.svg" alt="" width={16} height={16}
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2" />
          <Input type="search" aria-label="Search projects in table" placeholder="Search projects"
            value={query} onChange={(event) => setQuery(event.target.value)} className="h-9 py-1.5 pl-8 text-sm" />
        </div>
        <select aria-label="Status filter" className={selectClass} value={status}
          onChange={(event) => setStatus(event.target.value as ProjectStatus | "all")}>
          {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select aria-label="Sort projects" className={`${selectClass} sm:ml-auto`} value={sort}
          onChange={(event) => setSort(event.target.value === "name" ? "name" : "recent")}>
          <option value="recent">Last deployed</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>

      <table className="w-full text-sm">
        <thead className="border-b border-neutral-200 text-left text-xs text-neutral-600">
          <tr>
            <th scope="col" className="px-3 py-3 font-medium sm:px-5">Project</th>
            <th scope="col" className="hidden px-4 py-3 font-medium lg:table-cell">Repository</th>
            <th scope="col" className="px-2 py-3 font-medium sm:px-4">Deployment status</th>
            <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">Last deployed</th>
            <th scope="col" className="w-10 px-2 py-3 sm:w-14 sm:px-4"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {rows.map((project) => (
            <tr key={project.id} className="hover:bg-neutral-50">
              <td className="px-3 py-3 sm:px-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={projectHref(project)} className="font-medium hover:text-indigo-800 hover:underline">
                    {project.name}
                  </Link>
                  {project.tech && <span className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-xs text-neutral-700">{project.tech}</span>}
                </div>
                <p className="mt-1 font-mono text-xs break-all text-neutral-600 lg:hidden">{project.repo}</p>
              </td>
              <td className="hidden px-4 py-3 font-mono text-xs break-all text-neutral-600 lg:table-cell">{project.repo}</td>
              <td className="px-2 py-3 sm:px-4"><ProjectStatusBadge status={project.status} /></td>
              <td className="hidden px-4 py-3 text-neutral-600 sm:table-cell">
                {project.lastDeployment ? <time dateTime={project.lastDeployment.timestamp}>{project.lastDeployment.label}</time> : "Never"}
              </td>
              <td className="px-2 py-3 sm:px-4"><ProjectActions project={project} /></td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={5} className="px-5 py-10 text-center text-neutral-600">No projects match your filters.</td></tr>
          )}
        </tbody>
      </table>

      <p role="status" className="border-t border-neutral-200 px-4 py-2.5 text-xs text-neutral-600">
        Showing {rows.length} of {projects.length} projects
      </p>
    </section>
  );
}
