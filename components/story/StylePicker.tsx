"use client";

import { useState } from "react";
import { isCreatorStyle } from "@/lib/creator-art";
import { TEMPLATES, type Format } from "@/lib/story-card";
import type { TemplateId } from "@/lib/types";
import { useToast } from "../ui/Toast";
import { useI18n } from "@/lib/i18n";

export function useDesign(initial: TemplateId = "ink") {
  const [template, setTemplate] = useState(initial);
  const [aspect, setFormat] = useState<Format>("story");
  const [image, setPhoto] = useState<HTMLImageElement>();
  return {
    template,
    setTemplate,
    format: isCreatorStyle(template) ? aspect : ("story" as const),
    setFormat,
    photo: template === "sunset" ? image : undefined,
    setPhoto,
  };
}

export function StylePicker({ design }: { design: ReturnType<typeof useDesign> }) {
  const { template, setTemplate, format, setFormat, photo, setPhoto } = design;
  const { locale } = useI18n();
  const hi = locale === "hi";
  const toast = useToast();
  const option =
    "inline-flex min-h-11 items-center gap-2 rounded-full border-2 pl-2 pr-4 font-semibold aria-pressed:border-navy aria-pressed:bg-white aria-pressed:shadow-[1px_2px_0] border-navy/15 hover:border-navy";

  return (
    <div className="mt-5 grid gap-5">
      {[true, false].map((classic) => (
        <fieldset key={String(classic)}>
          <legend className="mb-2 font-semibold">{classic ? (hi ? "क्लासिक" : "Classic") : hi ? "क्रिएटर" : "Creator"}</legend>
          <div className="flex flex-wrap gap-2">
            {TEMPLATES.filter((t) => classic !== isCreatorStyle(t.id)).map((t) => (
              <button key={t.id} type="button" aria-pressed={template === t.id} onClick={() => setTemplate(t.id)} className={option}>
                <span className="size-6 rounded-full border border-black/15" style={{ background: t.swatch }} />
                {hi ? t.hi : t.name}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      {template !== "sunset" && (
        <button
          type="button"
          className="w-fit font-semibold text-ink underline underline-offset-4"
          onClick={() => setTemplate("sunset")}
        >
          {hi ? "अपनी फ़ोटो के लिए सूर्यास्त चुनें" : "Use a photo with Sunset"}
        </button>
      )}
      {template === "sunset" && (
        <div>
          {photo ? (
            <button type="button" className="font-semibold underline" onClick={() => setPhoto(undefined)}>
              {hi ? "फ़ोटो हटाएँ" : "Remove photo"}
            </button>
          ) : (
            <label className="relative cursor-pointer font-semibold text-ink underline focus-within:outline-2">
              {hi ? "अपनी फ़ोटो लगाएँ" : "Use your own photo"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  e.target.value = "";
                  if (file.size > 12 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                    toast(hi ? "12 MB से छोटी JPG, PNG या WebP फ़ाइल चुनें।" : "Choose a JPG, PNG or WebP under 12 MB.", "warn");
                    return;
                  }
                  const url = URL.createObjectURL(file);
                  try {
                    const image = new Image();
                    image.src = url;
                    await image.decode();
                    setPhoto(image);
                  } catch {
                    toast(hi ? "यह फ़ोटो खुल नहीं पाई।" : "Couldn’t read this photo.", "warn");
                  } finally {
                    URL.revokeObjectURL(url);
                  }
                }}
              />
            </label>
          )}
          <p className="text-sm text-navy-soft">
            {hi ? "फ़ोटो सिर्फ़ इसी एक्सपोर्ट के लिए है।" : "For this export only. Photos stay on your device."}
          </p>
        </div>
      )}
      {isCreatorStyle(template) && (
        <fieldset>
          <legend className="mb-2 font-semibold">{hi ? "आकार" : "Export size"}</legend>
          <div className="flex flex-wrap gap-2">
            {(["story", "feed"] as const).map((id) => (
              <button key={id} type="button" className={option} aria-pressed={format === id} onClick={() => setFormat(id)}>
                <span className={`ml-1 block h-5 rounded-[3px] border-2 ${id === "story" ? "w-3" : "w-4"}`} />
                {id === "story" ? (hi ? "स्टोरी 9:16" : "Story 9:16") : hi ? "फ़ीड 4:5" : "Feed 4:5"}
              </button>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
