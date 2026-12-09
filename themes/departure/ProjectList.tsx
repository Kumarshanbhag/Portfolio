// Departures' projects: rows on a flip board — flight code, destination, type and status.
import type { Project } from "@/lib/content";
import { pad } from "@/components/sections/Head";

/** A flight code from the project's initials, e.g. "PC01" for Plan Compare. */
const code = (p: Project, i: number) => p.title.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() + pad(i + 1);

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="board">
      <div className="bd-h" aria-hidden="true"><span>Flight</span><span>Destination</span><span>Type</span><span>Status</span></div>
      {projects.map((p, i) => (
        <a key={p.slug} className="bd-r rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span>{code(p, i)}</span>
          <span className="bd-d">{p.title}</span>
          <span>{p.kind}</span>
          <span className="bd-s">Boarding</span>
        </a>
      ))}
    </div>
  );
}
