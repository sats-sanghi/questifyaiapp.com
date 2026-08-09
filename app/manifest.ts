import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Questify",
    short_name: "Questify",
    description: "AI question generation, revision, mock tests, and analytics for competitive exam preparation.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#20262e",
    theme_color: "#20262e",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/questify-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable"
      }
    ]
  };
}
