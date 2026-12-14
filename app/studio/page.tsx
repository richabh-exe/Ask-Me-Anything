import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { CardStudio } from "@/components/story/CardStudio";
import { SiteNav } from "@/components/ui/SiteNav";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { pageMetadata } from "@/lib/metadata";
import { getDb } from "@/lib/server/db";
import { getProfileById, toPublicProfile } from "@/lib/server/repo";
import { absoluteUrl, jsonLd } from "@/lib/seo";

const description =
  "Design Instagram Q&A invitations and answer cards with abstract backgrounds, your own photo and downloadable Story or feed sizes.";
export const metadata = pageMetadata({
  title: "Instagram Q&A Story Card Maker",
  description,
  path: "/studio",
  image: { url: "/og/creator.png", alt: "Poocho Q&A card designs" },
});

async function PersonalStudio() {
  const { userId } = await auth();
  const profile = userId ? await getProfileById(getDb(), userId) : null;
  return <CardStudio profile={profile ? toPublicProfile(profile) : null} />;
}

export default function StudioPage() {
  return (
    <>
      <SiteNav tone="paper" />
      <main id="main" className="on-paper mx-auto w-full max-w-[1120px] flex-1 px-4 py-10 sm:px-10">
        <h1 className="text-6xl font-extrabold tracking-[-.025em] sm:text-7xl">Card studio</h1>
        <p className="mt-3 max-w-2xl text-xl text-navy-soft">{description}</p>
        <Suspense fallback={<p className="my-10 min-h-96">Loading your canvas…</p>}>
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
              url: absoluteUrl("/studio"),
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
