import type { Metadata } from "next";
import { Suspense } from "react";
import { getDemoUser } from "./src/auth/session";
import { WorkspaceSidebar } from "./src/comp/sidebar/sidebar";
import { projects } from "./src/data/projects";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeployX",
  description: "Deploy supported web applications from GitHub to AWS.",
};

async function SessionSidebar() {
  const account = await getDemoUser();
  if (!account) return null;

  return <WorkspaceSidebar projects={projects} account={account} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="grid min-h-dvh grid-cols-1 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[auto_minmax(0,1fr)]">
        <Suspense>
          <SessionSidebar />
        </Suspense>
        <div className="col-start-1 row-start-2 min-w-0 md:col-start-2">{children}</div>
      </body>
    </html>
  );
}
