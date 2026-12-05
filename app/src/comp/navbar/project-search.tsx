"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { filterProjects, projectHref, type Project } from "../../data/projects";
import { Input } from "../ui/input";

export function ProjectSearch({ projects, initialQuery }: { projects: readonly Project[]; initialQuery: string }) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [focused, setFocused] = useState(false);
  const [selected, setSelected] = useState(-1);
  const term = query.trim();
  const matches = term ? filterProjects(projects, term) : [];
  const open = focused && Boolean(term);
  const selectedId = open && matches[selected] ? `${listId}-${selected}` : undefined;

  useEffect(() => {
    if (selectedId) document.getElementById(selectedId)?.scrollIntoView({ block: "nearest" });
  }, [selectedId]);

  function openProject(project: Project) {
    setFocused(false);
    setSelected(-1);
    setQuery("");
    router.push(projectHref(project));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (open && matches[selected]) {
      openProject(matches[selected]);
      return;
    }
    setFocused(false);
    router.push(term ? `/projects?${new URLSearchParams({ q: term })}` : "/projects");
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setFocused(false);
      setSelected(-1);
    }
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && matches.length) {
      event.preventDefault();
      setFocused(true);
      const next = event.key === "ArrowDown" ? selected + 1 : selected < 0 ? matches.length - 1 : selected - 1;
      setSelected((next + matches.length) % matches.length);
    }
  }

  return (
    <form role="search" aria-label="Search projects" action="/projects" onSubmit={submit}
      className="relative min-w-0 flex-1">
      <Image src="/workspace-sidebar/search.svg" alt="" width={16} height={16}
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2" />
      <Input
        type="search"
        role="combobox"
        name="q"
        aria-label="Search by project name or repository"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={selectedId}
        autoComplete="off"
        placeholder="Search projects…"
        value={query}
        maxLength={120}
        className="h-10 min-w-0 pl-9 text-sm"
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); setSelected(-1); }}
        onKeyDown={navigate}
        onChange={(event) => { setQuery(event.target.value); setFocused(true); setSelected(-1); }}
      />
      {open && (
        <div className="absolute top-full z-20 mt-1 w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-md">
          {matches.length === 0 && <p role="status" className="px-3 py-4 text-sm text-neutral-600">No matching projects.</p>}
          <ul id={listId} role="listbox" aria-label="Matching projects" className="max-h-64 overflow-y-auto p-1">
            {matches.map((project, index) => (
              <li
                key={project.id}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={selected === index}
                className="cursor-pointer rounded-md px-3 py-2 hover:bg-neutral-100 aria-selected:bg-indigo-50"
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => openProject(project)}
              >
                <span className="block truncate text-sm font-medium">{project.name}</span>
                <span className="block truncate text-xs text-neutral-600">{project.repo}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
