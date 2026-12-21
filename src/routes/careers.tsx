import { createFileRoute } from "@tanstack/react-router";
import { CleanPage } from "@/components/thynk14/CleanSite";
import { seoHead } from "@/lib/seo";

// 26/11/2026 (v16 + SEO): title/description approved by Mike; canonical + hreflang from seoHead (src/lib/seo.ts).
export const Route = createFileRoute("/careers")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      path: "/careers",
      lang: "en",
      title: "Videographer & Video Editor (Ioannina) · Careers · Thynk Digital Agency",
      description: "Thynk Digital Agency is hiring a Videographer & Video Editor in Ioannina, Greece: shoots at clients' locations and short-form editing for social media and ads. We also accept applications in performance marketing, social media, design, video editing, web development and AI automation.",
    }),
  component: () => <CleanPage path="/careers" />,
});
