// Zen's projects: a sparse numbered list.
import type { Project } from "@/lib/content";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="zn-list">
      {projects.map((p, i) => (
        <a key={p.slug} className="zn-i rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span className="num">{pad(i + 1)}</span>
          <h3>{p.title}</h3>
          <p>{p.kind}</p>
        </a>
      ))}
    </div>
  );
}
