"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import type { DemoUser } from "../../auth/session";
import { projectHref, type Project } from "../../data/projects";
import { WorkspaceNavbar } from "../navbar/navbar";
import { platformLinks } from "./workspace-navigation";

const projectIcons = ["frame", "chart", "map"];
const row = "flex min-h-8 items-center gap-2 rounded-lg px-2 py-1.5 text-left";
const group = "flex flex-col gap-1 p-2";
const groupLabel = "p-2 text-xs/4 font-medium text-neutral-600";
const header = "m-2 flex items-center gap-2 rounded-lg p-2 font-medium";
const surface = "flex flex-col bg-neutral-50 font-sans text-sm/5 text-neutral-900";
const iconButton = "grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-neutral-100";

function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <Image className="shrink-0" src={`/workspace-sidebar/${name}.svg`} alt="" width={size} height={size} />
  );
}

export function WorkspaceSidebar({ projects, account }: { projects: readonly Project[]; account: DemoUser }) {
  const path = usePathname();
  const activeProject = projects.find((project) => projectHref(project) === path);
  const view = useSearchParams().get("view") ?? "overview";
  const initials = account.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const [collapsed, setCollapsed] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  function navigation(compact: boolean, mobile = false) {
    const visibleProjects = showAll ? projects : projects.slice(0, 3);
    const headerClass = compact ? `${header} justify-center p-0` : header;
    return (
      <>
        {!compact && <Link href="/" aria-label="DeployX workspace" className={`${header} ${mobile ? "mr-14" : ""}`}>
          <Image src="/Gemini_Generated_Image_k8xs7vk8xs7vk8xs.jpg" alt="DeployX" width={1200} height={1024} className="h-10 w-48 object-cover" />
        </Link>}
        <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="Workspace navigation">
          <div className={compact ? `${group} px-1.75` : group}>
            {!compact && <p className={groupLabel}>Platform</p>}
            {platformLinks.map(({ href, label, icon }) => {
              const itemClass = compact ? `${row} justify-center px-0` : row;
              const content = <><Icon name={icon} />{!compact && <span>{label}</span>}</>;
              if (href === "/" || href === "/projects") {
                return (
                  <Link key={href} href={href} className={`${itemClass} hover:bg-neutral-100 aria-[current=page]:bg-indigo-50`}
                    aria-label={compact ? label : undefined} title={compact ? label : undefined}
                    aria-current={href === path ? "page" : undefined} onClick={mobile ? () => dialog.current?.close() : undefined}>
                    {content}
                  </Link>
                );
              }
              return (
                <span key={href} className={itemClass} role="link" aria-disabled="true" title={compact ? label : undefined} aria-label={compact ? label : undefined}>
                  {content}
                </span>
              );
            })}
          </div>
          {activeProject && (
            <div role="group" aria-label="Project workspace" className={compact ? `${group} px-1.75` : group}>
              {!compact && <p className={groupLabel}>Project workspace</p>}
              {([
                { view: "overview", label: "Overview", href: path, icon: "frame" },
                { view: "analysis", label: "Analysis", href: `${path}?view=analysis`, icon: "chart" },
                { view: "readiness", label: "Readiness", href: `${path}?view=readiness`, icon: "check-circle" },
                { view: "deployments", label: "Deployments", href: `${path}?view=deployments`, icon: "deployments" },
                { view: "environment", label: "Environment Variables", href: `${path}?view=environment`, icon: "key" },
              ] as const).map((item) => (
                <Link
                  key={item.view}
                  href={item.href}
                  className={`${row} hover:bg-neutral-100 aria-[current=page]:bg-indigo-50 aria-[current=page]:font-semibold aria-[current=page]:text-indigo-800 ${compact ? "justify-center px-0" : ""}`}
                  aria-current={view === item.view ? "page" : undefined}
                  aria-label={compact ? item.label : undefined}
                  title={compact ? item.label : undefined}
                  onClick={mobile ? () => dialog.current?.close() : undefined}
                >
                  <Icon name={item.icon} />
                  {!compact && <span>{item.label}</span>}
                </Link>
              ))}
            </div>
          )}
          {!compact && (
            <>
              <div className={group}>
                <p className={groupLabel}>Projects</p>
                {visibleProjects.map((project, index) => (
                  <Link className={`${row} hover:bg-neutral-100 aria-[current=location]:bg-neutral-100`} key={project.id} href={projectHref(project)}
                    aria-current={path === projectHref(project) ? "location" : undefined} onClick={mobile ? () => dialog.current?.close() : undefined}>
                    <Icon name={projectIcons[index % projectIcons.length]} />
                    <span className="truncate">{project.name}</span>
                  </Link>
                ))}
                {projects.length > 3 && (
                  <button
                    className={`${row} cursor-pointer text-neutral-600 hover:bg-neutral-100`}
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((current) => !current)}
                  >
                    <Icon name="more" />
                    {showAll ? "Show fewer" : "More"}
                  </button>
                )}
              </div>
              <div className={`${group} mt-auto pt-6 text-neutral-600`}>
                <span className={row} role="link" aria-disabled="true"><Icon name="support" />Support</span>
                <span className={row} role="link" aria-disabled="true"><Icon name="feedback" />Feedback</span>
              </div>
            </>
          )}
        </nav>
        <div className={headerClass}>
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e8e2fa] text-[11px] text-[#493579]" aria-label={account.name}>{initials}</span>
          {!compact && (
            <>
              <span className="min-w-0 flex-1 truncate">{account.name}<small className="block truncate text-xs/4 font-normal">{account.email}</small></span>
              <Icon name="chevrons" />
            </>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <aside id="workspace-sidebar" className={`${surface} sticky top-0 col-start-1 row-span-2 row-start-1 hidden h-dvh shrink-0 self-start rounded-[10px] rounded-tr-none border border-neutral-200 md:flex ${collapsed ? "w-12" : "w-64"}`}>
        {navigation(collapsed)}
      </aside>
      <WorkspaceNavbar
        accountName={account.name}
        projects={projects}
        collapsed={collapsed}
        menuButton={menuButton}
        onOpenMenu={() => dialog.current?.showModal()}
        onToggleSidebar={() => setCollapsed((current) => !current)}
      />
      <dialog
        id="workspace-navigation"
        ref={dialog}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(280px,100vw)] backdrop:bg-black/40 md:hidden"
        aria-label="Workspace navigation"
        onClose={() => menuButton.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className={`${surface} relative h-full`}>
          <button
            className={`${iconButton} absolute top-2 right-2`}
            type="button"
            aria-label="Close workspace navigation"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" size={24} />
          </button>
          {navigation(false, true)}
        </div>
      </dialog>
    </>
  );
}
