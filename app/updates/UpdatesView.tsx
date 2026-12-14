import Link from "next/link";
import { StoryShowcase } from "@/components/landing/StoryShowcase";
import { ReleaseActions } from "./ReleaseActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { ButtonLink } from "@/components/ui/Button";
import { absoluteUrl, jsonLd } from "@/lib/seo";

const studioRelease = { id: "creator-studio", date: "2026-12-14" };

const releases = [
  {
    ...studioRelease,
    label: "14 December 2026",
    title: "A new look for your next Q&A",
    intro: "Make an invite, collect questions and share your answers in a matching style. Your existing Poocho link still works.",
    features: [
      [
        "Five new styles, plus all five Classics",
        "Put your own photo behind a question with Sunset, or try Chrome, Ripple, Bloom and Aura. Ink is back as the default. You can use any Classic for invites and answers.",
      ],
      ["One prompt for the session", "Pick a topic for your invite. You can also put it on your ask page without changing your link."],
      [
        "Stories and feed posts",
        "Export any new design as a 9:16 Story or a 4:5 post. Add a Link sticker to your Story so followers can ask you a question.",
      ],
      [
        "A faster inbox",
        "Share your link in one tap or customise the invite in Studio. Search your new and answered questions by text or name. Sort oldest first to catch the ones you missed.",
      ],
      [
        "An easier first question",
        "Visitors can tap a sentence starter, finish it in their own words and send it when they’re ready.",
      ],
    ],
  },
];

const hindiReleases = [
  {
    ...studioRelease,
    label: "14 दिसंबर 2026",
    title: "आपके अगले सवाल-जवाब के लिए नए कार्ड",
    intro: "निमंत्रण बनाएँ, सवाल लें और उसी डिज़ाइन में जवाब शेयर करें। आपका पुराना Poocho लिंक अब भी काम करता है।",
    features: [
      [
        "पाँच नए डिज़ाइन और पाँचों क्लासिक",
        "सूर्यास्त में अपनी फ़ोटो लगाएँ या क्रोम, लहर, फूल और आभा आज़माएँ। शुरुआत स्याही से होगी। हर क्लासिक डिज़ाइन में निमंत्रण और जवाब दोनों बना सकते हैं।",
      ],
      ["एक ही विषय", "निमंत्रण के लिए कोई विषय चुनें। लिंक बदले बिना उसे अपने सवालों के पेज पर भी दिखाएँ।"],
      [
        "स्टोरी और फ़ीड पोस्ट",
        "नए डिज़ाइन को 9:16 की स्टोरी या 4:5 की पोस्ट में सेव करें। स्टोरी में लिंक स्टिकर लगाएँ ताकि फ़ॉलोअर्स सवाल पूछ सकें।",
      ],
      [
        "इनबॉक्स में आसान खोज",
        "एक टैप में लिंक शेयर करें या स्टूडियो में निमंत्रण सजाएँ। नाम या शब्द से सवाल खोजें और सबसे पुराने सवाल पहले देखें।",
      ],
      ["पहला सवाल पूछना हुआ आसान", "अब लोग सुझाए गए वाक्य को अपने शब्दों में पूरा करके सवाल भेज सकते हैं।"],
    ],
  },
];

export function UpdatesView({ hi }: { hi: boolean }) {
  return (
    <>
      <SiteNav tone="paper" />
      <main id="main" className="on-paper mx-auto w-full max-w-[1180px] flex-1 px-5 py-12 sm:px-10">
        <h1 className="text-5xl font-extrabold tracking-[-.026em] sm:text-7xl">
          {hi ? "Poocho में नया क्या है" : "What’s new in Poocho"}
        </h1>
        {(hi ? hindiReleases : releases).map((release) => (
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
                <ButtonLink href={hi ? "/hi/studio" : "/studio"}>{hi ? "कार्ड स्टूडियो आज़माएँ" : "Try Card studio"}</ButtonLink>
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
              <Link
                href={hi ? "/hi/guides/anonymous-questions-instagram-story" : "/use-cases/creator-qa"}
                className="mt-7 inline-block font-bold text-ink underline"
              >
                {hi ? "इंस्टाग्राम पर सवाल-जवाब कैसे करें" : "How to run a Q&A on Instagram"}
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
                  url: absoluteUrl((hi ? "/hi/updates#" : "/updates#") + release.id),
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
