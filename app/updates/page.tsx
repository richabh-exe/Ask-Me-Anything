import { LocaleScope } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { UpdatesView } from "@/app/updates/UpdatesView";

const title = "What’s new in Poocho";
const description = "Explore Card studio, five new Q&A card styles, feed exports, session prompts and a searchable creator inbox.";
export const metadata = pageMetadata({
  absoluteTitle: title,
  description,
  path: "/updates",
  languages: { en: "/updates", hi: "/hi/updates" },
  image: { url: "/og/creator.png", alt: "Poocho Q&A card designs" },
});

export default function Updates() {
  return (
    <LocaleScope locale="en" alternate="/hi/updates">
      <UpdatesView hi={false} />
    </LocaleScope>
  );
}
