import { homeImage, OG_SIZE } from "@/lib/og/render";

export const alt = "Poocho creator Q&A and abstract Story cards";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return homeImage();
}
