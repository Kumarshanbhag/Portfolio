// Blueprint's projects: drawing sheets with a title block (title, drawing number, type, stack).
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="sheets">
      {projects.map((p, i) => (
        <a key={p.slug} className="sheet rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <Cover p={p} i={i} />
          <div className="sheet-tb">
            <span><small>Title</small><b className="big">{p.title}</b></span>
            <span><small>Dwg no.</small><b className="big">{pad(i + 1)}</b></span>
            <span><small>Type</small>{p.kind}</span>
            <span><small>Stack</small>{p.tags.slice(0, 2).join(", ")}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
