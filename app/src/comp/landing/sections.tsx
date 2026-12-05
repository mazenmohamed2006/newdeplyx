import Image from "next/image";
import Link from "next/link";
import { LandingLogo } from "./header";

const steps = [
  ["mail", "Connect a GitHub repository", "Give DeployX read access to the repositories you choose."],
  ["zap", "Review readiness and configure", "Check readiness and configure deployment settings before shipping."],
  ["barchart2", "Deploy to AWS", "Provision infrastructure and get a live application URL."],
];
const features = [
  ["mail", "GitHub repository integration", "Connect repositories and deploy straight from your main branch."],
  ["zap", "Deployment readiness checks", "Catch missing build steps and misconfigurations before production."],
  ["barchart2", "Automated deployment workflows", "Follow a guided, repeatable workflow from commit to a live URL."],
  ["smile", "Infrastructure provisioning", "DeployX provisions your AWS resources with Terraform."],
  ["command", "Environment configuration", "Set the variables your application needs for each environment."],
  ["messagecircle", "Deployment status and logs", "Follow deployment progress and inspect build logs."],
];

export function LandingHero() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-12 pb-16 text-center sm:pt-20 lg:pt-28 lg:pb-22">
      <p className="inline-flex items-center gap-1 rounded-full bg-neutral-200 px-3 py-1 text-xs font-medium">
        <Image src="/landing/github.svg" alt="" width={14} height={14} /> GitHub to AWS, in a guided workflow
      </p>
      <h1 className="mx-auto mt-4 max-w-5xl text-4xl leading-[1.12] font-normal tracking-tight text-black sm:text-6xl lg:text-[clamp(4rem,6.7vw,6rem)]">
        Connect GitHub. Deploy automatically.
      </h1>
      <p className="mx-auto mt-6 max-w-[38ch] text-base leading-relaxed text-neutral-600 lg:mt-12 lg:text-xl">
        Deploy your supported web applications to AWS through a simplified workflow, without manually managing cloud infrastructure.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5 lg:mt-12">
        <Link href="/login" className="rounded-full bg-neutral-200 px-7 py-3 text-sm font-medium hover:bg-neutral-300 sm:px-11 sm:py-4">Log in</Link>
        <Link href="/signup" className="rounded-full bg-linear-to-r from-indigo-600 to-indigo-900 px-7 py-3 text-sm font-semibold text-white hover:from-indigo-700 sm:px-10 sm:py-4">Get started</Link>
      </div>
    </section>
  );
}

export function LandingFeatures({ workflow = false }: { workflow?: boolean }) {
  const id = workflow ? "how-it-works" : "features";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 bg-neutral-50 px-5 py-14 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight md:text-4xl">{workflow ? "How it works" : "Everything you need to ship"}</h2>
        <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-neutral-600 md:text-lg">
          {workflow ? "Connect your repository, prepare the build, and deploy your application to AWS." : "Configure, launch, and track deployments from one workspace."}
        </p>
        <ul className="mt-9 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
          {(workflow ? steps : features).map(([icon, title, copy]) => (
            <li key={title}>
              <span className="grid size-12 place-items-center rounded-full bg-[#f4ebff]">
                <Image src={`/landing/${icon}.svg`} alt="" width={20} height={20} />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-neutral-600 md:text-base">{copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="bg-white px-5 sm:px-8">
      <div className="mx-auto max-w-[1240px]">
        <section className="py-14 text-center lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Ready to deploy your first project?</h2>
          <p className="mt-3 text-neutral-600">Connect a repository and let DeployX guide you from build to a live URL.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 min-[420px]:flex-row">
            <Link href="/login" className="rounded-lg border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-neutral-50">View demo</Link>
            <Link href="/signup" className="rounded-lg bg-[#6941c6] px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800">Get started</Link>
          </div>
        </section>
        <div className="flex flex-col gap-5 border-y border-neutral-200 py-7 sm:flex-row sm:items-center sm:justify-between">
          <LandingLogo />
          <nav className="flex flex-wrap gap-5 text-sm text-neutral-600" aria-label="Footer navigation">
            <a href="#products" className="hover:underline">Product</a>
            <a href="#how-it-works" className="hover:underline">How it works</a>
            <a href="#features" className="hover:underline">Features</a>
          </nav>
        </div>
        <p className="py-6 text-sm text-neutral-500">© DeployX</p>
      </div>
    </footer>
  );
}
