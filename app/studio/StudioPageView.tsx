import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { CardStudio } from "@/components/story/CardStudio";
import { SiteNav } from "@/components/ui/SiteNav";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { getDb } from "@/lib/server/db";
import { getProfileById, toPublicProfile } from "@/lib/server/repo";
import { absoluteUrl, jsonLd } from "@/lib/seo";

async function PersonalStudio() {
  const { userId } = await auth();
  const profile = userId ? await getProfileById(getDb(), userId) : null;
  return <CardStudio profile={profile ? toPublicProfile(profile) : null} />;
}

export function StudioPageView({ hi, description }: { hi: boolean; description: string }) {
  return (
    <>
      <SiteNav tone="paper" />
      <main id="main" className="on-paper mx-auto w-full max-w-[1120px] flex-1 px-4 py-10 sm:px-10">
        <h1 className="text-6xl font-extrabold tracking-[-.025em] sm:text-7xl">{hi ? "कार्ड स्टूडियो" : "Card studio"}</h1>
        <p className="mt-3 max-w-2xl text-xl text-navy-soft">{description}</p>
        <Suspense fallback={<p className="my-10 min-h-96">{hi ? "कार्ड तैयार हो रहा है…" : "Loading your canvas…"}</p>}>
          <PersonalStudio />
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Poocho Card Studio",
              description,
              url: absoluteUrl(hi ? "/hi/studio" : "/studio"),
              operatingSystem: "Web",
              applicationCategory: "DesignApplication",
            }),
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
