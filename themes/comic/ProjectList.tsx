// Comic's projects: issue covers on a rack.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="issues">
      {projects.map((p, i) => (
        <a key={p.slug} className="issue rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span className="iss-n">Issue #{i + 1}</span>
          <Cover p={p} i={i} />
          <h3>{p.title}</h3>
          <p>{p.kind}</p>
        </a>
      ))}
    </div>
  );
}
