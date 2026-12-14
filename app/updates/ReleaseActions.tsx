"use client";

import { useToast } from "@/components/ui/Toast";
import { copyText } from "@/lib/share";
import { siteOrigin, serverOrigin } from "@/lib/site";

export function ReleaseActions({ id, title, intro }: { id: string; title: string; intro: string }) {
  const toast = useToast();
  const path = "/updates#" + id;
  const message = intro + "\n\nRead what’s new in Poocho\n" + serverOrigin() + path;
  return (
    <>
      <button
        type="button"
        className="font-semibold underline underline-offset-4"
        onClick={async () => {
          const copied = await copyText(siteOrigin() + path);
          toast(copied ? "Release link copied." : "Couldn’t copy the link. Copy the page address instead.");
        }}
      >
        Copy link
      </button>
      <a
        className="font-semibold underline underline-offset-4"
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}`}
      >
        Share by email
      </a>
    </>
  );
}
