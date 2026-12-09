// Cyberpunk's projects: tilted neon billboards.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="boards">
      {projects.map((p, i) => (
        <a key={p.slug} className="board rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <Cover p={p} i={i} />
          <h3>{p.title}</h3>
          <p>{p.kind}</p>
        </a>
      ))}
    </div>
  );
}
