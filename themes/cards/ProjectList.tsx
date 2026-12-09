// Trading cards' projects: collectible cards with a number, type, cover and stack.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="deck">
      {projects.map((p, i) => (
        <a key={p.slug} className="tc rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <div className="tc-top"><span>#{pad(i + 1)}</span><span>{p.kind}</span></div>
          <Cover p={p} i={i} />
          <b>{p.title}</b>
          <ul>{p.tags.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
        </a>
      ))}
    </div>
  );
}
