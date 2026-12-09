// Scrapbook's projects: polaroids at slight angles with a handwritten caption.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="polas">
      {projects.map((p, i) => (
        <a key={p.slug} className="pola rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <Cover p={p} i={i} />
          <span>{p.title}</span>
          <small>{p.kind}</small>
        </a>
      ))}
    </div>
  );
}
