"use client";

import { useEffect, useRef } from "react";
import {
  cardHeight,
  CARD_W,
  drawAnswerCard,
  drawInviteCard,
  ensureCardFonts,
  type CardContent,
  type InviteContent,
} from "@/lib/story-card";

type Props = { photo?: HTMLImageElement } & (
  | { kind: "answer"; content: CardContent; resolution?: number; className?: string; label: string }
  | { kind: "invite"; content: InviteContent; resolution?: number; className?: string; label: string }
);

/** Live preview drawn by the same code that renders the exported PNG. */
export function StoryCanvas({ photo, kind, content, resolution = 0.5, className = "", label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const signature = JSON.stringify(content);

  useEffect(() => {
    let cancelled = false;
    const data = JSON.parse(signature);
    void ensureCardFonts(data.template).then(() => {
      const ctx = ref.current?.getContext("2d");
      if (cancelled || !ctx) return;
      if (kind === "answer") drawAnswerCard(ctx, data as CardContent, resolution, photo);
      else drawInviteCard(ctx, data as InviteContent, resolution, photo);
    });
    return () => {
      cancelled = true;
    };
  }, [kind, signature, resolution, photo]);

  return (
    <canvas
      ref={ref}
      width={Math.round(CARD_W * resolution)}
      height={Math.round(cardHeight(content.format) * resolution)}
      role="img"
      aria-label={label}
      className={`block h-auto w-full ${className}`}
    />
  );
}
