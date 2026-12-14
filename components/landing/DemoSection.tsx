"use client";

import { useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { HeroDemo } from "./HeroDemo";

export function DemoSection() {
  const desk = useRef<HTMLElement>(null);
  const { locale, t } = useI18n();
  return (
    <section ref={desk} className="desk overflow-hidden px-5 py-16 text-white">
      <div className="mx-auto grid max-w-[1080px] items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-5xl font-extrabold tracking-tight">{locale === "hi" ? "फ़िल्टर आज़माइए" : "Try the question filter"}</h2>
          <p className="mt-4 max-w-sm text-xl">{t("how.3.body")}</p>
          <ButtonLink variant="haldi" className="mt-6" href="/studio">
            {locale === "hi" ? "कार्ड बनाइए" : "Design a story card"}
          </ButtonLink>
        </div>
        <HeroDemo deskRef={desk} />
      </div>
    </section>
  );
}
