import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Radiant Autism Center",
    short_name: "Radiant Autism",
    description:
      "OAP Covered & RBA Supervised ABA Therapy, Speech Therapy, Occupational Therapy, and Early Intervention Programs.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#233F8C",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
