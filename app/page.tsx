import type { Metadata } from "next";
import { ClaimLink } from "@/components/landing/ClaimLink";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PledgeSection } from "@/components/landing/PledgeSection";
import { DemoSection } from "@/components/landing/DemoSection";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { pageMetadata } from "@/lib/metadata";
import { BRAND } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Poocho | Anonymous Q&A Links & Instagram Story Cards",
  description: BRAND.description,
  path: "/",
  languages: { en: "/", hi: "/hi" },
});

export default function Home() {
  return (
    <>
      <main id="main" className="flex-1">
        <Hero />
        <HowItWorks />
        <DemoSection />
        <PledgeSection />
        <ClaimLink />
      </main>
      <SiteFooter />
    </>
  );
}
