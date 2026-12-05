import Image from "next/image";
import Link from "next/link";
import { analysisHref, analysisSections, type AnalysisSectionId } from "../../data/analysis";
import type { Project } from "../../data/projects";

export function AnalysisRail({ project, section, accountName }: {
  project: Project;
  section: AnalysisSectionId;
  accountName: string;
}) {
  const initials = accountName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <nav aria-label="Analysis sections"
      className="sticky top-0 flex h-[calc(100dvh-6.5rem)] min-h-0 w-12 flex-col items-center self-start rounded-[10px] border border-neutral-200 bg-neutral-50 px-1 py-1.5 xl:h-[calc(100dvh-4rem)]">
      <ul className="flex min-h-0 flex-1 flex-col items-center gap-1 overflow-y-auto [scrollbar-width:none] sm:gap-2">
        {analysisSections.map(({ id, label, icon }) => (
          <li key={id} className="shrink-0">
            <Link href={analysisHref(project, id)} aria-label={label} title={label}
              aria-current={id === section ? "page" : undefined}
              className="grid size-9 place-items-center rounded-md hover:bg-neutral-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-700 aria-[current=page]:bg-indigo-100">
              <Image src={`/workspace-sidebar/${icon}.svg`} alt="" width={23} height={23} className="brightness-0" />
            </Link>
          </li>
        ))}
      </ul>
      <span role="img" aria-label={accountName} title={accountName}
        className="mt-2 grid size-8 shrink-0 place-items-center rounded-full bg-violet-100 text-xs font-semibold text-violet-800">
        <span aria-hidden="true">{initials}</span>
      </span>
    </nav>
  );
}
