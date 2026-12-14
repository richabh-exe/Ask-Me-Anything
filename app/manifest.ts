import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Poocho",
    short_name: "Poocho",
    description: "Anonymous questions from real people, filtered before you see them.",
    start_url: "/inbox",
    display: "standalone",
    background_color: "#fffbf5",
    theme_color: "#fffbf5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
