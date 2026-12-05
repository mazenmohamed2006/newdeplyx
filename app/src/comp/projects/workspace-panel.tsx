import type { ReactNode } from "react";

export function WorkspacePanel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-neutral-200 bg-white p-5 shadow-card">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-neutral-600">{description}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ProjectValue({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-sm text-neutral-600">{label}</dt><dd className="mt-1 text-sm font-medium">{value}</dd></div>;
}
