"use client";
// /projects: every project in the theme's own display, with tag filters.
import { useState } from "react";
import type { Project } from "@/lib/content";
import { useLook } from "./LookProvider";
import { Head } from "./sections/Head";

export function ProjectsView({ projects }: { projects: Project[] }) {
  const { mod } = useLook();
  const [filter, setFilter] = useState("all");
  const counts = new Map<string, { n: number; label: string }>();
  projects.forEach((p) => p.tags.forEach((t) => {
    const k = t.toLowerCase();
    counts.set(k, { n: (counts.get(k)?.n ?? 0) + 1, label: t });
  }));
  const tags = [...counts.keys()].sort((a, b) => counts.get(b)!.n - counts.get(a)!.n || a.localeCompare(b)).slice(0, 9);
  const show = (p: Project) => filter === "all" || p.tags.some((t) => t.toLowerCase() === filter);
  return (
    <>
      <Head i={3} name="Projects" title={mod.titles.projects} as="h1"
        lead="A selection of things I have built, from product UI and design systems to Node.js services." />
      {tags.length > 1 && (
        <div className="filters rv" role="group" aria-label="Filter projects by technology">
          {["all", ...tags].map((k) => (
            <button key={k} type="button" className="chip-btn" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {k === "all" ? "All" : counts.get(k)!.label}
            </button>
          ))}
        </div>
      )}
      <mod.ProjectList projects={projects} show={show} />
    </>
  );
}
