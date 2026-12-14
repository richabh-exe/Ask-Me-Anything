"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CREATOR_STYLES } from "@/lib/creator-art";
import { useI18n } from "@/lib/i18n";

const deck = [
  { id: "ink", name: "Ink", hi: "स्याही", swatch: "#2940D9" },
  ...(["wave", "aura", "bloom", "sunset", "chrome"] as const).map((id) => CREATOR_STYLES.find((style) => style.id === id)!),
];

export function StoryShowcase() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState(0);
  const origin = useRef<number | null>(null);
  const count = deck.length;
  const hi = locale === "hi";
  const move = (delta: number) => setActive((index) => (index + delta + count) % count);
  const style = deck[active];
  const examples = [
    [t("cards.q"), t("cards.a")],
    hi ? ["आज किस बात ने हँसाया?", "माँ की पहली रील।"] : ["Last thing that made you smile?", "Mum sent me her first reel."],
    hi ? ["आपको प्रेरणा कहाँ से मिलती है?", "आपके सवालों से।"] : ["Where do you find ideas?", "In the comments."],
    hi ? ["खाली दिन आप कैसे बिताएँगे?", "चाय, किताब और थोड़ी धूप।"] : ["Your perfect day off?", "A book, a balcony and endless chai."],
    hi ? ["आप फिर कहाँ जाएँगे?", "गोवा, बारिश में।"] : ["Where would you go back to?", "Goa in the rain. Every time."],
    hi ? ["नया गाना कब आएगा?", "शुक्रवार की रात!"] : ["When’s the next single dropping?", "Friday at midnight."],
  ];
  return (
    <div className="showcase" role="region" aria-label={t("cards.example")}>
      <div
        className="deck"
        onTouchStart={(e) => {
          origin.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - (origin.current ?? 0);
          if (origin.current !== null && Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
          origin.current = null;
        }}
      >
        {deck.map((item, i) => {
          const offset = (i - active + count) % count;
          const name = hi ? item.hi : item.name;
          return (
            <button
              key={item.id}
              type="button"
              className="deck-card"
              data-position={offset === count - 1 ? "left" : offset === 1 ? "right" : offset === 0 ? "front" : "hidden"}
              aria-label={offset === 0 ? (hi ? "अगला कार्ड" : "Show next card") : name}
              aria-hidden={offset > 1 && offset !== count - 1}
              tabIndex={offset === 0 ? 0 : -1}
              style={{ background: item.swatch }}
              onClick={() => move(offset || 1)}
            >
              {offset < 2 || offset === count - 1 ? (
                <Image
                  unoptimized
                  className="size-full object-cover"
                  width={520}
                  height={924}
                  loading={offset === 0 ? "eager" : "lazy"}
                  src={`/cards/examples/${locale}-${item.id}.webp`}
                  alt={name}
                />
              ) : null}
            </button>
          );
        })}
        <svg
          className="deck-stars"
          viewBox="0 0 92 95"
          fill="#ffdb4c"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M32 7Q34 42 62 46 35 47 30 85 27 49 3 46 29 42 32 7Z" />
          <path d="M73 3Q74 21 88 23 74 24 72 43 70 26 58 23 71 21 73 3Z" />
        </svg>
        <svg className="deck-heart" viewBox="0 0 120 110" aria-hidden="true">
          <path
            d="M58 101C48 91 2 61 6 31 10 2 45-1 60 25 80-7 117 8 114 38 111 63 76 90 58 101Z"
            stroke="currentColor"
            strokeWidth="4"
            fill="#ff86bd"
          />
          <path d="M58 95C44 82 10 58 11 33M62 29Q72 10 91 11" stroke="#ffbade" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M37 53Q59 81 82 51" stroke="currentColor" strokeLinecap="round" strokeWidth="5" fill="none" />
          <ellipse cx="48" cy="42" rx="4" ry="9" />
          <ellipse cx="70" cy="42" rx="4" ry="9" />
        </svg>
      </div>
      <div className="relative z-10 flex items-center justify-center gap-5">
        {[-1, 1].map((delta) => (
          <button
            key={delta}
            type="button"
            className={`deck-arrow ${delta === 1 ? "order-last" : ""}`}
            onClick={() => move(delta)}
            aria-label={delta < 0 ? (hi ? "पिछला" : "Previous style") : hi ? "अगला" : "Next style"}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: delta < 0 ? "rotate(180deg)" : "" }}
            >
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        ))}
        <div className="flex items-center gap-2">
          {deck.map((item, i) => (
            <button
              type="button"
              key={item.id}
              aria-label={hi ? item.hi : item.name}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className="grid h-10 place-content-center"
            >
              <span className={`block h-2.5 rounded-full transition-all ${active === i ? "w-6 bg-navy" : "w-2.5 bg-navy/25"}`} />
            </button>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {hi ? style.hi : style.name}. {examples[active].join(" ")}
        </span>
      </div>
    </div>
  );
}
