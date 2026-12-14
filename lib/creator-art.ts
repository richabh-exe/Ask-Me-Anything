import type { TemplateId } from "./types";

export const CREATOR_STYLES = [
  { id: "aura", name: "Aura", hi: "आभा", swatch: "linear-gradient(155deg,#ffc4f8, #ff5787 32%,#7327ee 78%)" },
  { id: "wave", name: "Ripple", hi: "लहर", swatch: "linear-gradient(135deg,#ffd24a 45%,#ff743d 45%)" },
  { id: "bloom", name: "Bloom", hi: "फूल", swatch: "linear-gradient(135deg,#c6aeff 45%,#8756f6 45%)" },
  { id: "sunset", name: "Sunset", hi: "सूर्यास्त", swatch: "linear-gradient(#324774, #ff8a69 54%, #291f23)" },
  { id: "chrome", name: "Chrome", hi: "क्रोम", swatch: "linear-gradient(120deg,#02021a,#949fff,#00185d,#06051b)" },
] as const;

export type CreatorStyle = (typeof CREATOR_STYLES)[number]["id"];
export function isCreatorStyle(id: TemplateId): id is CreatorStyle {
  return CREATOR_STYLES.some((style) => style.id === id);
}

const art = new Map<CreatorStyle, HTMLImageElement>();
export async function loadArt(style?: TemplateId) {
  if (style !== "aura" && style !== "chrome" && style !== "sunset") return;
  let image = art.get(style);
  if (!image) {
    image = new Image();
    image.src = "/cards/" + style + ".webp";
    art.set(style, image);
  }
  await image.decode().catch(() => {
    art.delete(style);
  });
}

type Context = CanvasRenderingContext2D;

function flower(ctx: Context, x: number, y: number, radius: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 9; i++) {
    ctx.rotate((Math.PI * 2) / 9);
    ctx.beginPath();
    ctx.ellipse(0, radius * 0.55, radius * 0.225, radius * 0.49, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ffe24a";
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBackdrop(ctx: Context, style: CreatorStyle, height: number, photo?: HTMLImageElement) {
  if (style !== "bloom" && style !== "wave") {
    const image = photo ?? art.get(style);
    if (image?.naturalWidth) {
      const zoom = Math.max(1080 / image.naturalWidth, height / image.naturalHeight);
      const w = image.naturalWidth * zoom,
        h = image.naturalHeight * zoom;
      ctx.drawImage(image, (1080 - w) / 2, (height - h) / 2, w, h);
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#393478");
      sky.addColorStop(0.46, "#ff8e65");
      sky.addColorStop(1, "#241635");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 1080, height);
    }
    const shade = ctx.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0.42, "transparent");
    shade.addColorStop(0.55, photo ? "#100918c9" : "#10091877");
    shade.addColorStop(1, style === "aura" ? "#24005255" : "#100918a6");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1080, height);
  } else if (style === "bloom") {
    ctx.fillStyle = "#c8b1ff";
    ctx.fillRect(0, 0, 1080, height);
    const scale = height / 1920;
    flower(ctx, 186, 140 * scale, 315 * scale, "#8652ed");
    flower(ctx, 931, 248 * scale, 110 * scale, "#fff8e8");
    flower(ctx, 990, height - 75 * scale, 340 * scale, "#8751f3");
    flower(ctx, 111, height - 180 * scale, 155 * scale, "#fff8e8");
  } else {
    ctx.fillStyle = "#ffda58";
    ctx.fillRect(0, 0, 1080, height);
    for (const flip of [false, true]) {
      ctx.save();
      if (flip) {
        ctx.translate(1080, height);
        ctx.rotate(Math.PI);
      }
      ctx.scale(1, height / 1920);
      for (const color of ["#ff753b", "#ff9bbf", "#fff4cc", "#ff753b", "#ff9bbf"]) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(-20, -100);
        ctx.lineTo(1100, -100);
        ctx.lineTo(1100, 390);
        ctx.bezierCurveTo(650, -175, 525, 620, -20, 190);
        ctx.fill();
        ctx.translate(0, -76);
      }
      ctx.restore();
    }
  }
}
