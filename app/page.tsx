import { Suspense } from "react";
import { getDemoUser } from "./src/auth/session";
import { DashboardPage } from "./src/pages/dashboard/dashboard";
import { LandingPage } from "./src/pages/landing/landing";

async function HomeContent() {
  return (await getDemoUser()) ? <DashboardPage /> : <LandingPage />;
}

export default function Home() {
  return <Suspense><HomeContent /></Suspense>;
}
