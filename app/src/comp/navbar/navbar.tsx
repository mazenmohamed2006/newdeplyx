"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Ref } from "react";
import { projectHref, type Project } from "../../data/projects";
import { ThemeToggle } from "../theme-toggle";
import { AccountMenu } from "./account-menu";
import { ProjectSearch } from "./project-search";

const iconButton = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-md hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2";

function Notifications() {
  return (
    <details className="relative">
      <summary aria-label="Notifications" title="Notifications" className={`${iconButton} list-none [&::-webkit-details-marker]:hidden`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" />
        </svg>
      </summary>
      <div className="absolute top-full right-0 z-30 mt-2 w-64 rounded-lg border border-neutral-200 bg-white p-4 text-sm shadow-md">
        <p className="font-semibold">Notifications</p>
        <p className="mt-2 text-neutral-600">You’re all caught up.</p>
      </div>
    </details>
  );
}

function ProjectBreadcrumb({ path, project, showingAnalysis }: { path: string; project?: Project; showingAnalysis: boolean }) {
  const onProjects = path === "/projects" || Boolean(project);

  return (
    <nav aria-label="Project breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-2 text-sm">
        <li className="shrink-0">
          {path === "/" ? (
            <span aria-current="page" className="font-semibold">Dashboard</span>
          ) : (
            <Link href="/" className="text-neutral-600 hover:text-indigo-800">Dashboard</Link>
          )}
        </li>
        {onProjects && (
          <li className="flex shrink-0 items-center gap-2">
            <span aria-hidden="true" className="text-neutral-400">/</span>
            {project ? <Link href="/projects" className="text-neutral-600 hover:text-indigo-800">Projects</Link> : <span aria-current="page" className="font-semibold">Projects</span>}
          </li>
        )}
        {project && (
          <li className="flex min-w-0 items-center gap-2">
            <span aria-hidden="true" className="text-neutral-400">/</span>
            {showingAnalysis ? (
              <Link href={projectHref(project)} className="truncate text-neutral-600 hover:text-indigo-800" title={project.name}>{project.name}</Link>
            ) : (
              <span aria-current="page" className="truncate font-semibold" title={project.name}>{project.name}</span>
            )}
          </li>
        )}
        {project && showingAnalysis && (
          <li className="flex shrink-0 items-center gap-2">
            <span aria-hidden="true" className="text-neutral-400">/</span>
            <span aria-current="page" className="font-semibold">Analysis</span>
          </li>
        )}
      </ol>
    </nav>
  );
}

export function WorkspaceNavbar({
  accountName,
  projects,
  collapsed,
  menuButton,
  onOpenMenu,
  onToggleSidebar,
}: {
  accountName: string;
  projects: readonly Project[];
  collapsed: boolean;
  menuButton: Ref<HTMLButtonElement>;
  onOpenMenu: () => void;
  onToggleSidebar: () => void;
}) {
  const path = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const activeProject = projects.find((project) => projectHref(project) === path);


  return (
    <header className="col-start-1 row-start-1 grid min-h-16 min-w-0 grid-cols-[minmax(0,1fr)] items-center gap-x-3 gap-y-2 self-start border-b border-neutral-200 bg-white px-3 py-2 text-neutral-900 sm:px-5 md:col-start-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div aria-label="Workspace toolbar" role="group" className="flex min-w-0 items-center gap-1 sm:gap-2">
        <button ref={menuButton} type="button" className={`${iconButton} md:hidden`} aria-label="Open workspace navigation"
          aria-haspopup="dialog" aria-controls="workspace-navigation" onClick={onOpenMenu}>
          <Image src="/workspace-sidebar/menu.svg" alt="" width={24} height={24} />
        </button>
        <button type="button" className={`${iconButton} hidden md:grid`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed}
          aria-controls="workspace-sidebar" onClick={onToggleSidebar}>
          <Image src="/workspace-sidebar/panel.svg" alt="" width={18} height={18} />
        </button>
        <ProjectBreadcrumb path={path} project={activeProject} showingAnalysis={searchParams.get("view") === "analysis"} />
      </div>
      <div className="col-start-1 row-start-2 flex min-w-0 items-center gap-1 xl:col-start-2 xl:row-start-1">
        <ThemeToggle />
        <ProjectSearch key={`${path}:${query}`} projects={projects} initialQuery={query} />
        <Notifications />
        <AccountMenu name={accountName} />
      </div>
    </header>
  );
}
