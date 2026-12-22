import type { MetadataRoute } from "next";
import { asset, site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#F6F7FB",
    theme_color: "#0A1640",
    icons: [
      { src: asset("/icon.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
