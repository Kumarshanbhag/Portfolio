// Studio's projects: a numbered typographic index; hovering a row floats its cover beside it.
import type { Project } from "@/lib/content";
import { Mock } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <ol className="ix">
      {projects.map((p, i) => (
        <li key={p.slug} className="rv" hidden={show && !show(p)}>
          <a href={`/projects/${p.slug}`}>
            <span className="num">{pad(i + 1)}</span>
            <span className="ix-t">{p.title}</span>
            <span className="ix-k">{p.kind}</span>
            <span className="ix-a" aria-hidden="true">↗</span>
            {p.image && <span className="ix-m cover"><Mock p={p} /></span>}
          </a>
        </li>
      ))}
    </ol>
  );
}
