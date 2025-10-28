import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Booking Bot Australia",
    short_name: "Booking Bot",
    description:
      "Progressive web app for managing Australian carwash bookings with secure role-based access.",
    start_url: "/",
    display: "standalone",
    background_color: "#f2f4f8",
    theme_color: "#0a2540",
    lang: "en-AU",
    icons: [
      {
        src: "/globe.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/vercel.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
