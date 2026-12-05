import Link from "next/link";
import { AuthForm } from "../../comp/auth/auth-form";
import { LandingLogo } from "../../comp/landing/header";
import { ThemeToggle } from "../../comp/theme-toggle";

export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";

  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-background via-background to-muted/50 font-sans text-foreground">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-4 py-4 sm:px-8">
        <LandingLogo />
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Back to Home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:px-6 sm:py-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-6 text-center">
            <h1 className="text-[26px] leading-tight font-semibold tracking-tight">
              {signup ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {signup ? "Start deploying repositories in seconds." : "Sign in to your DeployX workspace."}
            </p>
          </div>

          <AuthForm mode={mode} />

          <div className="mt-6 text-center text-xs leading-5 text-muted-foreground">
            <p>Secure authentication powered by DeployX.</p>
            <p>Your credentials are handled by the existing auth service.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
