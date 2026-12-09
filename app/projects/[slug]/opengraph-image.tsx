import { getContent, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project from Kumar Shanbhag's portfolio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getContent();
  const p = c.projects.find((x) => x.slug === slug);
  return ogImage({ kicker: p?.kind || "Project", title: p?.title ?? c.profile.name, sub: p?.summary ?? "", foot: c.profile.name });
}
