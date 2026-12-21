import { createFileRoute } from "@tanstack/react-router";
import { CleanPage } from "@/components/thynk14/CleanSite";
import { seoHead } from "@/lib/seo";

// 26/11/2026 (v16 + SEO): title/description approved by Mike; canonical + hreflang from seoHead (src/lib/seo.ts).
export const Route = createFileRoute("/el/careers")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      path: "/careers",
      lang: "el",
      title: "Videographer & Video Editor (Ιωάννινα) · Καριέρα · Thynk Digital Agency",
      description: "Η Thynk Digital Agency αναζητά Videographer & Video Editor στα Ιωάννινα: γυρίσματα στους πελάτες και μοντάζ short-form βίντεο για social media και διαφημίσεις. Δεχόμαστε επίσης αιτήσεις συνεργασίας για performance marketing, social media, design, video editing, web development και AI αυτοματισμούς.",
    }),
  component: () => <CleanPage path="/careers" lang="el" />,
});
