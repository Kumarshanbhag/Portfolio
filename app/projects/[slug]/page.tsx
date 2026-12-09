import { notFound } from "next/navigation";
import { getProjects } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { ProjectView } from "@/components/ProjectView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  if (!p) return {};
  const description = (p.summary || p.kind).slice(0, 157) + ((p.summary || p.kind).length > 157 ? "…" : "");
  return pageMeta({ title: p.title, description, path: `/projects/${p.slug}` });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const list = getProjects();
  const i = list.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  return <ProjectView p={list[i]} i={i} prev={list[i - 1]} next={list[i + 1]} />;
}
