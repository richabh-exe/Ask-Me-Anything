"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { SiteNav } from "@/components/ui/SiteNav";
import { useI18n } from "@/lib/i18n";
import { StoryShowcase } from "./StoryShowcase";

export function Hero() {
  const { t, locale } = useI18n();
  const { isSignedIn } = useAuth();
  const hi = locale === "hi";
  const items = hi
    ? ["असली सवाल", "गुमनाम सवाल", "स्टोरी कार्ड", "अपने फ़िल्टर", "हिंदी और अंग्रेज़ी"]
    : ["Real questions", "Anonymous Q&A", "Custom story cards", "Smart filters", "Hindi + English"];

  return (
    <section className="on-paper overflow-hidden bg-paper">
      <link rel="preload" as="image" href="/cards/aura.webp" />
      <SiteNav tone="paper" />
      <div className="hero-frame">
        <div className="hero-copy">
          <h1 className={hi ? "hero-title hindi" : "hero-title"}>
            <span className="relative inline-block">
              {t("hero.line1")}
              <svg className="absolute -top-[.18em] -right-[.58em] w-[.57em]" viewBox="0 0 68 64" aria-hidden="true">
                <path d="M8 38 14 6m9 38L47 15M33 55l29-9" stroke="currentColor" fill="none" strokeLinecap="round" strokeWidth="6" />
              </svg>
            </span>
            <br />
            <span className="relative inline-block">
              {t("hero.line2")}
              <svg aria-hidden="true" className="absolute -bottom-[.12em] left-[2%] w-[96%] -z-10" viewBox="0 0 500 46">
                <path
                  d="M7 27Q222-10 492 17Q327 8 131 40"
                  stroke="#ff87c1"
                  fill="none"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="hero-body">{t("hero.body")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 max-[900px]:justify-center">
            <Link
              href={isSignedIn ? "/inbox" : "/start"}
              className="sticker inline-flex h-15 items-center gap-4 rounded-full bg-[#ff94c8] px-7 pt-1 text-xl font-bold hover:bg-[#ffafd7]"
            >
              {isSignedIn ? t("nav.inbox") : t("hero.cta")}
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                className="mb-1"
              >
                <path d="M3 12h18m-8-8 8 8-8 8" />
              </svg>
            </Link>
            <Link href="/@demo" className="inline-flex items-center gap-2 text-lg font-semibold underline-offset-5 hover:underline">
              <svg width="26" height="26" aria-hidden="true" viewBox="0 0 26 26" className="mb-0.5">
                <circle cx="13" cy="13" r="11.7" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="m10.5 8 8 5-8 5z" fill="currentColor" />
              </svg>
              {t("hero.secondary")}
            </Link>
          </div>
          <p className="mt-7 flex items-center gap-2 text-base font-medium text-navy-soft max-[900px]:justify-center">
            <svg
              width="18"
              height="20"
              viewBox="0 0 20 22"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M10 2 2 5v5q0 6 8 10 8-4 8-10V5Z" />
              <path d="m6.5 10 2.5 2.5 4.5-5" />
            </svg>
            {t("hero.trust1")} <span>·</span> {t("hero.trust3")}
          </p>
        </div>
        <StoryShowcase />
      </div>
      <div className="flex justify-center gap-8 overflow-hidden border-y-2 border-navy bg-[#cdb7ff] py-5 text-[clamp(1.25rem,1.8vw,2rem)] leading-tight font-bold tracking-tight whitespace-nowrap">
        {[...items, ...items].map((label, i) => (
          <div key={i} aria-hidden={i >= items.length} className="flex shrink-0 items-center gap-[3vw]">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0Q13 11 24 12 13 13 12 24 11 13 0 12 11 11 12 0" />
            </svg>
            <span className="pt-1">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
