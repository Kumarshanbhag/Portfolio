// Arcade's projects: a level-select grid of pixel-shadowed cartridges.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="levels">
      {projects.map((p, i) => (
        <a key={p.slug} className="lvl rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span className="lvl-n">Level 1-{i + 1}</span>
          <Cover p={p} i={i} />
          <h3>{p.title}</h3>
        </a>
      ))}
    </div>
  );
}
