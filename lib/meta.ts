// Page metadata in one shape: title, description, canonical URL (never with a hash), Open Graph and a large Twitter card.
// Share images come from each route's opengraph-image.tsx; metadataBase in the root layout makes their URLs absolute.
import type { Metadata } from "next";
import profile from "@/content/profile.json";

export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const full = title ? `${title} · ${profile.name}` : `${profile.name} — Frontend Developer`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: profile.name, title: full, description, url: path },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
