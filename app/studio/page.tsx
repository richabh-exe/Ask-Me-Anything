import { LocaleScope } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { StudioPageView } from "@/app/studio/StudioPageView";

const description =
  "Design Instagram Q&A invitations and answer cards with abstract backgrounds, your own photo and downloadable Story or feed sizes.";
export const metadata = pageMetadata({
  title: "Instagram Q&A Story Card Maker",
  description,
  path: "/studio",
  languages: { en: "/studio", hi: "/hi/studio" },
  image: { url: "/og/creator.png", alt: "Poocho Q&A card designs" },
});

export default function StudioPage() {
  return (
    <LocaleScope locale="en" alternate="/hi/studio">
      <StudioPageView hi={false} description={description} />
    </LocaleScope>
  );
}
