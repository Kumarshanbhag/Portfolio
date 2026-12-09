// The standard project card (cover, number, title, summary, stack), for themes without their own project display.
import type { Project } from "@/lib/content";
import { Cover } from "./Cover";
import { pad } from "./sections/Head";

export function ProjectCard({ p, i, hidden }: { p: Project; i: number; hidden?: boolean }) {
  return (
    <a className="card proj rv" href={`/projects/${p.slug}`} hidden={hidden}>
      <Cover p={p} i={i} />
      <span className="arrow" aria-hidden="true">↗</span>
      <div className="card-b">
        <span className="num">{pad(i + 1)}</span>
        <h3>{p.title}</h3>
        {p.kind && <p className="proj-kind">{p.kind}</p>}
        {p.summary && <p className="proj-sum">{p.summary}</p>}
        {p.tags.length > 0 && (
          <ul className="tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        )}
      </div>
    </a>
  );
}
