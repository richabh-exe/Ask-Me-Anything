"use client";

import { useI18n } from "@/lib/i18n";
import { useToast } from "@/components/ui/Toast";
import { copyText } from "@/lib/share";
import { siteOrigin, serverOrigin } from "@/lib/site";

export function ReleaseActions({ id, title, intro }: { id: string; title: string; intro: string }) {
  const toast = useToast();
  const hi = useI18n().locale === "hi";
  const path = (hi ? "/hi/updates#" : "/updates#") + id;
  const message = intro + (hi ? "\n\nपढ़ें Poocho में नया क्या है\n" : "\n\nRead what’s new in Poocho\n") + serverOrigin() + path;
  return (
    <>
      <button
        type="button"
        className="font-semibold underline underline-offset-4"
        onClick={async () => {
          const copied = await copyText(siteOrigin() + path);
          toast(
            hi
              ? copied
                ? "लिंक कॉपी हो गया।"
                : "पेज का पता कॉपी करें।"
              : copied
                ? "Release link copied."
                : "Couldn’t copy the link. Copy the page address instead.",
          );
        }}
      >
        {hi ? "लिंक कॉपी करें" : "Copy link"}
      </button>
      <a
        className="font-semibold underline underline-offset-4"
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}`}
      >
        {hi ? "ईमेल से शेयर करें" : "Share by email"}
      </a>
    </>
  );
}
