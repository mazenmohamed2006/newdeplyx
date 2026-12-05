import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { analysisHref, analysisPreview, analysisSections, getAnalysisStatus, type AnalysisSectionId } from "../../data/analysis";
import type { Project } from "../../data/projects";
import { AnalysisRail } from "./analysis-rail";
import { AnalysisPieChart } from "./analysis-pie-chart";

const statusStyles = {
  completed: { label: "Completed", color: "bg-emerald-50 text-emerald-800" },
  failed: { label: "Failed", color: "bg-red-50 text-red-800" },
  not_analyzed: { label: "Not analyzed", color: "bg-neutral-100 text-neutral-700" },
};

function TechnologyChart({ project }: { project: Project }) {
  const technologies = new Map<string, number>();
  for (const component of analysisPreview.components) {
    for (const technology of component.technologies) {
      technologies.set(technology, (technologies.get(technology) ?? 0) + 1);
    }
  }
  if (project.tech && !technologies.has(project.tech)) technologies.set(project.tech, 1);

  return <AnalysisPieChart technologies={Array.from(technologies)} />;
}

function AnalysisCard({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <article className="min-w-0 rounded-md bg-indigo-50 p-3.5 text-indigo-950">
      <span className="mb-4 grid size-8 place-items-center rounded-md bg-indigo-200">
        <Image src={`/workspace-sidebar/${icon}.svg`} alt="" width={19} height={19} />
      </span>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-1 text-xs/5 text-indigo-900">{children}</div>
    </article>
  );
}

function AnalysisSection({ id, title, description, action, destination, children }: {
  id: string; title: string; description: string; action?: string; destination?: string; children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
        <div>
          <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
          <p className="mt-1 max-w-xl text-sm text-neutral-600">{description}</p>
        </div>
        {action && destination && <Link href={destination}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs font-medium hover:border-indigo-300 hover:bg-indigo-50">
          {action}
          <Image src="/landing/arrowright.svg" alt="" width={16} height={16} />
        </Link>}
      </header>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{children}</div>
    </section>
  );
}

export function AnalysisOverview({ project, section: current, accountName }: { project: Project; section: AnalysisSectionId; accountName: string }) {
  const status = getAnalysisStatus(project);
  const { label, color } = statusStyles[status];
  const overview = current === "overview";
  const title = analysisSections.find(({ id }) => id === current)?.label ?? "Analysis overview";

  return (
    <main className="grid min-h-full grid-cols-[auto_minmax(0,1fr)] bg-white text-neutral-900">
      <AnalysisRail project={project} section={current} accountName={accountName} />
      <div className="mx-auto w-full max-w-6xl min-w-0 space-y-10 px-3 py-6 sm:px-8 lg:space-y-14 lg:px-12 lg:py-8">
        <section id="analysis-summary" className="scroll-mt-4 border-b border-neutral-200 pb-4" aria-labelledby="analysis-title">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 id="analysis-title" className="text-xl font-semibold tracking-tight">{title}</h1>
            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{label}</span>
          </div>
          <p className="mt-1 break-words text-sm text-neutral-600">
            Demo analysis for {project.repo}
            {status === "completed" && <> · <code>{project.branch ?? "Unknown branch"}</code> · <code>{analysisPreview.revision}</code> · {analysisPreview.inspectedFiles} files inspected</>}
          </p>
          {status === "completed" && overview && <TechnologyChart project={project} />}
        </section>

        {status !== "completed" ? (
          <section className="rounded-lg border border-neutral-200 bg-neutral-50 p-5">
            <h2 className="font-semibold">{status === "failed" ? "Analysis results unavailable" : "No analysis yet"}</h2>
            <p className="mt-1 text-sm text-neutral-600">
              {status === "failed" ? "The latest demo analysis failed." : "This project has no recorded analysis run."}
            </p>
          </section>
        ) : (
          <>
            {(overview || current === "architecture") && <AnalysisSection id="application-structure" title="Application structure"
              description="Components and source relationships recorded in the sample revision."
              action={overview ? "Full architecture" : undefined} destination={analysisHref(project, "architecture")}>
              {analysisPreview.components.map((component, index) => (
                <AnalysisCard key={component.name} icon={["server-cog", "database", "key"][index]} title={component.name}>
                  <p>{component.kind} · <code>{component.root}</code></p>
                  <p>{component.technologies.join(" · ")}</p>
                </AnalysisCard>
              ))}
              <AnalysisCard icon="git-compare" title="Recorded relationships">
                <details open={current === "architecture"} className="scroll-mt-4">
                  <summary className="cursor-pointer font-medium">Source relationships</summary>
                  <p className="mt-1">The web app references the API and shared UI. The API references PostgreSQL.</p>
                </details>
              </AnalysisCard>
            </AnalysisSection>}

            {(overview || current === "build-runtime") && <AnalysisSection id="build-runtime" title="Recommended next step"
              description={analysisPreview.findings[0].action} action={overview ? "Build and runtime" : undefined} destination={analysisHref(project, "build-runtime")}>
              <AnalysisCard icon="server-cog" title="Build command">
                <details open={current === "build-runtime"} className="scroll-mt-4">
                  <summary className="cursor-pointer font-mono">npm run build</summary>
                  <p className="mt-1">Declared in the sample <code>package.json</code>.</p>
                </details>
              </AnalysisCard>
              <AnalysisCard icon="sparkles" title="Start command"><code>npm run start</code></AnalysisCard>
              <AnalysisCard icon="git-compare" title="Runtime"><p>Node.js 20</p></AnalysisCard>
              <AnalysisCard icon="key" title="Package manager"><p>npm</p></AnalysisCard>
            </AnalysisSection>}

            {(overview || current === "findings") && <AnalysisSection id="analysis-findings" title="What needs attention"
              description="Priority findings from the sample, with evidence and next actions."
              action={overview ? "All findings" : undefined} destination={analysisHref(project, "findings")}>
              {analysisPreview.findings.map((finding) => (
                <AnalysisCard key={finding.title} icon={finding.severity === "Review" ? "alert-triangle" : "database"} title={finding.title}>
                  <p>{finding.description}</p>
                  <details open={current === "findings"} className="mt-2 scroll-mt-4">
                    <summary className="cursor-pointer font-medium">Supporting evidence</summary>
                    <p className="mt-1 break-words"><code>{finding.path}</code> · {finding.evidence}</p>
                    <p className="mt-1">{finding.action}</p>
                  </details>
                </AnalysisCard>
              ))}
              <AnalysisCard icon="key" title="What remains unknown">
                <details id="analysis-coverage" className="scroll-mt-4">
                  <summary className="cursor-pointer font-medium">Analysis coverage</summary>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    {analysisPreview.limitations.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              </AnalysisCard>
            </AnalysisSection>}

            {current === "relationships" && (
              <AnalysisSection id="source-relationships" title="Recorded source relationships"
                description="Dependencies and references observed in the sample revision.">
                <AnalysisCard icon="git-compare" title="Web application to API service"><code>src/lib/api.ts</code></AnalysisCard>
                <AnalysisCard icon="database" title="API service to PostgreSQL"><code>server/db.ts</code></AnalysisCard>
                <AnalysisCard icon="key" title="Web application to Shared UI package"><code>tsconfig.json</code></AnalysisCard>
              </AnalysisSection>
            )}

            {current === "data" && (
              <AnalysisSection id="data-resources" title="Detected data resources"
                description="Data resources referenced by the sample revision.">
                <AnalysisCard icon="database" title="PostgreSQL">
                  <p>The API service declares a PostgreSQL provider.</p>
                  <code className="break-all">prisma/schema.prisma</code>
                </AnalysisCard>
              </AnalysisSection>
            )}

            {current === "coverage" && (
              <AnalysisSection id="analysis-coverage" title="What remains unknown" description="Inspection limits recorded in the sample run.">
                {analysisPreview.limitations.map((item) => (
                  <AnalysisCard key={item} icon="key" title="Coverage limitation"><p>{item}</p></AnalysisCard>
                ))}
              </AnalysisSection>
            )}
          </>
        )}
      </div>
    </main>
  );
}
