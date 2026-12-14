import { LocaleScope } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { UpdatesView } from "@/app/updates/UpdatesView";

const description = "कार्ड स्टूडियो, पाँच नए डिज़ाइन, फ़ीड पोस्ट और इनबॉक्स में सवाल खोजने की सुविधा के बारे में जानें।";
export const metadata = pageMetadata({
  title: "Poocho में नया क्या है",
  description,
  locale: "hi",
  path: "/hi/updates",
  languages: { en: "/updates", hi: "/hi/updates" },
  image: { url: "/og/hi/home.png", alt: "Poocho के सवाल-जवाब कार्ड" },
});

export default function Updates() {
  return (
    <LocaleScope locale="hi" alternate="/updates">
      <UpdatesView hi />
    </LocaleScope>
  );
}
