import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "../theme-toggle";

export function LandingLogo() {
  return (
    <Link href="/" aria-label="DeployX home" className="inline-flex shrink-0">
      <Image src="/landing/deployx-logo.jpg" alt="DeployX" width={168} height={56} className="h-auto w-24 sm:w-36 lg:w-40" />
    </Link>
  );
}

export function LandingHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-3 px-3 sm:min-h-20 sm:px-8">
        <LandingLogo />
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex" aria-label="Main navigation">
          <a href="#products" className="hover:text-indigo-700">Product</a>
          <a href="#features" className="hover:text-indigo-700">Services</a>
          <a href="#how-it-works" className="hover:text-indigo-700">How it works</a>
          <a href="#features" className="hover:text-indigo-700">Features</a>
        </nav>
        <div className="flex shrink-0 items-center gap-2 text-xs font-medium sm:gap-4 sm:text-sm">
          <ThemeToggle />
          <Link href="/login" className="rounded-lg border border-neutral-400 px-3 py-2 text-indigo-800 hover:bg-neutral-100 sm:px-5 sm:py-3">Sign in</Link>
          <Link href="/signup" className="rounded-lg bg-indigo-900 px-3 py-2 text-white hover:bg-indigo-800 sm:px-5 sm:py-3">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
