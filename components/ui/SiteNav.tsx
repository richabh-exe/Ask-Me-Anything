"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { LocaleToggle } from "@/components/ui/LocaleToggle";
import { useI18n } from "@/lib/i18n";

export function SiteNav({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const { t, locale } = useI18n();
  const { isSignedIn } = useAuth();
  const [open, setOpen] = useState(false);
  const hi = locale === "hi";
  const links = [
    { href: hi ? "/hi#how" : "/#how", title: hi ? "कैसे काम करता है" : "How it works" },
    { href: "/studio", title: hi ? "कार्ड स्टूडियो" : "Card studio" },
    { href: "/updates", title: hi ? "नया क्या है" : "What’s new" },
  ];

  return (
    <header className={`relative z-20 ${tone === "ink" ? "text-white" : "text-navy"}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-[1300px] items-center justify-between gap-1 px-3 min-[390px]:gap-3 min-[390px]:px-4 py-5 sm:px-10 sm:py-6">
        <Link href="/" aria-label={t("nav.home")} className="rounded-lg">
          <Wordmark />
        </Link>
        <div className="hidden items-center gap-9 font-semibold lg:flex">
          {links.map(({ href, title }) => (
            <Link key={href} href={href} className="relative underline-offset-5 hover:underline">
              {title}
              {href === "/updates" && <span className="absolute -right-2.5 top-0 size-2 rounded-full bg-[#ff629d]" />}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-1 font-semibold min-[390px]:gap-3 sm:gap-6">
          <div className="hidden sm:block">
            <LocaleToggle tone={tone} />
          </div>
          {!isSignedIn && (
            <Link className="hidden underline-offset-4 hover:underline sm:block" href="/sign-in">
              {t("nav.signIn")}
            </Link>
          )}
          <Link
            href={isSignedIn ? "/inbox" : "/start"}
            className={`inline-flex h-11 items-center rounded-full px-3 pt-0.5 text-sm whitespace-nowrap min-[390px]:px-4 min-[390px]:text-base sm:px-6 ${tone === "ink" ? "bg-white text-navy hover:bg-haldi" : "bg-navy text-white hover:bg-ink"}`}
          >
            {isSignedIn ? t("nav.inbox") : t("nav.getLink")}
          </Link>
          {isSignedIn && <UserButton />}
          <button
            type="button"
            className="grid h-10 w-8 place-items-center lg:hidden"
            aria-label={hi ? "मेनू" : "Menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d={open ? "M5 5l14 14M5 19L19 5" : "M2 8h20M2 16h20"} />
            </svg>
          </button>
        </div>
        {open && (
          <div className="absolute inset-x-4 top-full grid gap-4 rounded-2xl border-2 border-navy bg-white p-6 font-semibold text-navy shadow-sticker lg:hidden">
            {links.map(({ href, title }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {title}
              </Link>
            ))}
            <Link href="/@demo">{t("nav.sample")}</Link>
            {!isSignedIn && <Link href="/sign-in">{t("nav.signIn")}</Link>}
            <div className="w-fit">
              <LocaleToggle tone="paper" />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
