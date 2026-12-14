"use client";

import Link from "next/link";
import { useState } from "react";
import { updateProfileAction } from "@/app/actions";
import { useSiteHost } from "@/lib/client/useSiteHost";
import { useI18n } from "@/lib/i18n";
import { askUrl } from "@/lib/site";
import { copyText, downloadBlob } from "@/lib/share";
import { drawAnswerCard, drawInviteCard, renderToBlob, type CardContent, type InviteContent } from "@/lib/story-card";
import { shareChannel, track } from "@/lib/analytics";
import type { PublicProfile } from "@/lib/types";
import { Button, ButtonLink } from "../ui/Button";
import { IconDownload, IconShare } from "../ui/Icons";
import { useToast } from "../ui/Toast";
import { StoryCanvas } from "./StoryCanvas";
import { StylePicker, useDesign } from "./StylePicker";
import { useShareCard } from "./useShareCard";

export function CardStudio({ profile }: { profile: PublicProfile | null }) {
  const design = useDesign();
  const { format, photo, template } = design;
  const { t, locale } = useI18n();
  const hi = locale === "hi";
  const host = useSiteHost();
  const toast = useToast();
  const share = useShareCard();
  const [previewAnswer, setPreviewAnswer] = useState(false);
  const [customPrompt, setPrompt] = useState(profile?.prompt);
  const prompt = customPrompt ?? t("demo.prompt");
  const [saved, setSaved] = useState(profile?.prompt);
  const [busy, setBusy] = useState(false);
  const handle = profile?.handle ?? "demo";
  const valid = Boolean(prompt.trim());
  const invite: InviteContent = {
    handle,
    host,
    prompt: prompt.trim() || t("demo.prompt"),
    mode: profile?.mode,
    format,
    template,
    labels: hi
      ? {
          bio: "लिंक बायो में है",
          sticker: "यहाँ लिंक स्टिकर लगाएँ",
          subline:
            profile?.mode === "named"
              ? "नाम बताकर पूछें।"
              : profile?.mode === "choice"
                ? "नाम बताना ज़रूरी नहीं।"
                : "गुमनाम सवाल पूछें।",
        }
      : undefined,
  };
  const answer: CardContent = {
    host,
    handle: "demo",
    template,
    format,
    question: t("cards.q"),
    answer: t("cards.a"),
    labels: { anonymous: t("demo.anon"), askedBy: t("ask.askedBy"), askMe: hi ? "यहाँ पूछें" : "Ask me on" },
  };

  async function exportCard(native: boolean) {
    setBusy(true);
    const draw = (ctx: CanvasRenderingContext2D) =>
      previewAnswer ? drawAnswerCard(ctx, answer, 1, photo) : drawInviteCard(ctx, invite, 1, photo);
    const file = `poocho-${previewAnswer ? "example" : handle}-${format}.png`;
    try {
      const channel = native ? shareChannel(await share(draw, file, askUrl(handle), template, format)) : "download";
      if (!native) {
        downloadBlob(await renderToBlob(draw, format, template), file);
        toast(hi ? "इमेज सेव हो गई।" : "Image saved.", "success");
      }
      if (channel && profile && !previewAnswer) track("link_shared", { channel, template, format, customPhoto: Boolean(photo) });
    } catch {
      toast(hi ? "इमेज नहीं बन पाई। फिर कोशिश करें।" : "Couldn’t create this image. Try again.", "warn");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="my-9 grid items-start gap-9 md:grid-cols-[1fr_42%]">
      <div>
        <div className="flex w-fit rounded-full bg-paper-dim p-1">
          {[false, true].map((value) => (
            <button
              type="button"
              key={String(value)}
              aria-pressed={value === previewAnswer}
              onClick={() => setPreviewAnswer(value)}
              className="rounded-full px-4 py-2 font-semibold aria-pressed:bg-navy aria-pressed:text-white"
            >
              {value ? (hi ? "जवाब का नमूना" : "Sample answer") : hi ? "निमंत्रण" : "Q&A invite"}
            </button>
          ))}
        </div>
        {previewAnswer ? (
          <p className="mt-5 max-w-md">
            {hi ? "यह सिर्फ़ एक उदाहरण है।" : "This example uses @demo."}{" "}
            <Link href={profile ? "/inbox" : "/start"} className="font-semibold text-ink underline">
              {hi ? "अपने सवालों के जवाब दें" : "Answer real questions in your inbox"}
            </Link>
          </p>
        ) : (
          <>
            <label className="mt-5 block font-semibold" htmlFor="prompt">
              {hi ? "आपका विषय" : "Session prompt"}
            </label>
            <textarea
              id="prompt"
              className="mt-2 block w-full rounded-2xl border-2 border-navy bg-white p-4 text-xl"
              maxLength={80}
              value={prompt}
              rows={2}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {(hi
                ? [
                    ["सफ़र", "मेरे अगले सफ़र के बारे में पूछें"],
                    ["वीडियो", "मेरी रील्स कैसे बनती हैं?"],
                    ["संगीत", "मेरे नए गाने के बारे में पूछें"],
                  ]
                : [
                    ["Travel", "Ask me about my last trip"],
                    ["Behind the scenes", "What do you want to know about making reels?"],
                    ["Music", "Ask me about the new track"],
                  ]
              ).map(([label, text]) => (
                <button
                  className="rounded-full bg-paper-dim px-3 py-1.5 text-base font-medium hover:bg-haldi"
                  key={label}
                  onClick={() => setPrompt(text)}
                >
                  {label}
                </button>
              ))}
            </div>
            {profile && (
              <div className="mt-4">
                {profile.paused && (
                  <p>
                    {hi ? "आपका इनबॉक्स रुका हुआ है।" : "Your inbox is paused."}{" "}
                    <Link className="underline" href="/settings">
                      {hi ? "सेटिंग में फिर से शुरू करें" : "Resume in settings"}
                    </Link>
                  </p>
                )}
                {saved === prompt.trim() ? (
                  <p>{hi ? `यह विषय @${handle} पर दिख रहा है।` : `This prompt is live on @${handle}.`}</p>
                ) : (
                  <button
                    type="button"
                    className="font-semibold text-ink underline disabled:opacity-50"
                    disabled={!valid || busy}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        const updated = await updateProfileAction({ prompt: prompt.trim() });
                        if (!updated) throw new Error();
                        setSaved(updated.prompt);
                        toast(hi ? "सवालों का पेज अपडेट हो गया।" : "Ask page updated.", "success");
                      } catch {
                        toast(hi ? "पेज अपडेट नहीं हो पाया।" : "Couldn’t update your page.", "warn");
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    {hi ? "मेरे सवालों का पेज भी अपडेट करें" : "Also update my ask page"}
                  </button>
                )}
              </div>
            )}
          </>
        )}
        <StylePicker design={design} />
        {!profile && (
          <div className="mt-6">
            <p className="mb-3">
              {hi ? "नमूने पर @demo है। अपने नाम के लिए लिंक बनाएँ।" : "Samples use @demo. Get a link to put your handle on the card."}
            </p>
            <ButtonLink
              href="/start"
              onClick={() => {
                try {
                  window.sessionStorage.setItem("poocho:prompt", prompt.trim());
                } catch {
                  /* The link works even when browser storage is disabled. */
                }
              }}
            >
              {t("hero.cta")}
            </ButtonLink>
          </div>
        )}
      </div>
      <div className="grid justify-items-center gap-5 rounded-[28px] bg-paper-dim p-5 md:sticky md:top-6">
        <div className="w-full max-w-[270px] overflow-hidden rounded-[22px] shadow-paper">
          {previewAnswer ? (
            <StoryCanvas kind="answer" label={answer.question + " " + answer.answer} content={answer} photo={photo} />
          ) : (
            <StoryCanvas kind="invite" label={invite.prompt} content={invite} photo={photo} />
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="paper" disabled={busy || (!previewAnswer && !valid)} onClick={() => void exportCard(false)}>
            <IconDownload />
            {hi ? "सेव करें" : "Save PNG"}
          </Button>
          {profile && !previewAnswer && (
            <Button disabled={busy || !valid || profile.paused} onClick={() => void exportCard(true)}>
              <IconShare />
              {hi ? "शेयर करें" : "Share"}
            </Button>
          )}
        </div>
        {profile && !previewAnswer && (
          <button
            className="font-semibold text-ink underline"
            onClick={async () =>
              toast(
                (await copyText(askUrl(handle)))
                  ? hi
                    ? "लिंक कॉपी हो गया।"
                    : "Link copied."
                  : hi
                    ? "लिंक कॉपी नहीं हो पाया।"
                    : "Couldn’t copy your link.",
              )
            }
          >
            {hi ? `@${handle} का लिंक कॉपी करें` : `Copy link for @${handle}`}
          </button>
        )}
        <p className="text-center text-base text-navy-soft">
          {format === "feed" ? "1080 × 1350" : "1080 × 1920"} ·{" "}
          {format === "feed"
            ? hi
              ? "लिंक अपने बायो में लगाएँ।"
              : "Put your link in your bio."
            : hi
              ? "स्टोरी में लिंक स्टिकर जोड़ें।"
              : "Add a Link sticker in Instagram Stories."}
        </p>
      </div>
    </div>
  );
}
