// Bento's projects: the standard card grid (the theme's CSS rounds and spaces the cards).
import type { Project } from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="grid-cards">
      {projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} hidden={show && !show(p)} />)}
    </div>
  );
}
