import { LocaleScope } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { StudioPageView } from "@/app/studio/StudioPageView";

const description = "स्टोरी या फ़ीड के लिए निमंत्रण और जवाब के कार्ड बनाएँ। अपनी फ़ोटो लगाएँ या दस डिज़ाइनों में से चुनें।";
export const metadata = pageMetadata({
  title: "इंस्टाग्राम के लिए सवाल-जवाब के कार्ड बनाएँ",
  description,
  locale: "hi",
  path: "/hi/studio",
  languages: { en: "/studio", hi: "/hi/studio" },
  image: { url: "/og/hi/home.png", alt: "Poocho के सवाल-जवाब कार्ड" },
});

export default function StudioPage() {
  return (
    <LocaleScope locale="hi" alternate="/studio">
      <StudioPageView hi description={description} />
    </LocaleScope>
  );
}
