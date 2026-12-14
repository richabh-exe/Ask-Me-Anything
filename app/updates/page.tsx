import Link from "next/link";
import { StoryShowcase } from "@/components/landing/StoryShowcase";
import { ReleaseActions } from "./ReleaseActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { ButtonLink } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, jsonLd } from "@/lib/seo";

const title = "What’s new in Poocho";
const description = "Explore Card studio, five new Q&A card styles, feed exports, session prompts and a searchable creator inbox.";
export const metadata = pageMetadata({
  absoluteTitle: title,
  description,
  path: "/updates",
  image: { url: "/og/creator.png", alt: "Poocho Q&A card designs" },
});

const releases = [
  {
    id: "creator-studio",
    date: "2026-12-14",
    label: "14 December 2026",
    title: "A new look for your next Q&A",
    intro: "Make an invite, collect questions and share your answers in a matching style. Your existing Poocho link still works.",
    features: [
      [
        "Five new card styles",
        "Try the soft gradients of Aura, the metallic curves of Chrome or the bold shapes of Ripple and Bloom. Sunset gives you a beach backdrop you can swap for your own photo.",
      ],
      ["One prompt for the session", "Pick a topic for your invite. You can also put it on your ask page without changing your link."],
      [
        "Stories and feed posts",
        "Export any new design as a 9:16 Story or a 4:5 post. Add a Link sticker to your Story so followers can ask you a question.",
      ],
      ["A faster inbox", "Search your new and answered questions by text or name. Sort oldest first to catch the ones you missed."],
      [
        "An easier first question",
        "Visitors can tap a sentence starter, finish it in their own words and send it when they’re ready.",
      ],
    ],
  },
];

export default function Updates() {
  return (
    <>
      <SiteNav tone="paper" />
      <main id="main" className="on-paper mx-auto w-full max-w-[1180px] flex-1 px-5 py-12 sm:px-10">
        <h1 className="text-5xl font-extrabold tracking-[-.026em] sm:text-7xl">{title}</h1>
        {releases.map((release) => (
          <article
            id={release.id}
            key={release.id}
            className="mt-10 grid scroll-mt-6 items-start gap-12 border-t-2 border-navy py-10 md:grid-cols-[1fr_44%]"
          >
            <div>
              <time dateTime={release.date} className="inline-block -rotate-2 rounded-lg bg-haldi px-3 py-1 font-bold">
                {release.label}
              </time>
              <h2 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{release.title}</h2>
              <p className="mt-4 text-xl">{release.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <ButtonLink href="/studio">Try Card studio</ButtonLink>
                <ReleaseActions id={release.id} title={release.title} intro={release.intro} />
              </div>
              <div className="mt-10 grid gap-6">
                {release.features.map(([heading, body]) => (
                  <section key={heading}>
                    <h3 className="text-2xl font-bold">{heading}</h3>
                    <p className="mt-1 text-lg text-navy-soft">{body}</p>
                  </section>
                ))}
              </div>
              <Link href="/use-cases/creator-qa" className="mt-7 inline-block font-bold text-ink underline">
                How to run a Q&A on Instagram
              </Link>
            </div>
            <div className="row-start-1 md:sticky md:top-12 md:col-start-2 md:pt-10">
              <StoryShowcase />
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: jsonLd({
                  "@context": "https://schema.org",
                  "@type": "BlogPosting",
                  headline: release.title,
                  description: release.intro,
                  datePublished: release.date,
                  url: absoluteUrl("/updates#" + release.id),
                  author: { "@id": absoluteUrl("/#organization") },
                }),
              }}
            />
          </article>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
