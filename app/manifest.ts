import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Automatica",
    short_name: "Automatica",
    description: "Automatic doors, roller shutters, barriers and security shutters in Lahore, Pakistan.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#123b5d",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
