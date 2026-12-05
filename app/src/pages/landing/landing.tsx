import { LandingHeader } from "../../comp/landing/header";
import { Products } from "../../comp/landing/products";
import { LandingFeatures, LandingFooter, LandingHero } from "../../comp/landing/sections";

export function LandingPage() {
  return (
    <div className="min-h-dvh bg-[#f7f8fa] font-sans text-neutral-900">
      <LandingHeader />
      <main>
        <LandingHero />
        <Products />
        <LandingFeatures workflow />
        <LandingFeatures />
      </main>
      <LandingFooter />
    </div>
  );
}
