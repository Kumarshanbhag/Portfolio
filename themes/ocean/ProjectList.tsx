// Ocean's projects: round portholes, each with a discovery number.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="ports">
      {projects.map((p, i) => (
        <a key={p.slug} className="port rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          {p.image && <div className="port-w"><Cover p={p} /></div>}
          <div>
            <span className="num">Discovery {pad(i + 1)}</span>
            <h3>{p.title}</h3>
            <p>{p.kind}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
