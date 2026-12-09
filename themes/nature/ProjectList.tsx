// Nature's projects: specimen cards taped into the journal, each tilted slightly.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="specs">
      {projects.map((p, i) => (
        <a key={p.slug} className="spec-c rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <Cover p={p} i={i} />
          <span className="num">Specimen No. {pad(i + 1)}</span>
          <h3>{p.title}</h3>
          <p><b>Kind:</b> {p.kind}</p>
          <p><b>Habitat:</b> {p.tags.join(", ")}</p>
        </a>
      ))}
    </div>
  );
}
