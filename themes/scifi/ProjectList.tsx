// Sci-fi's projects: mission cards with a status light and a progress bar.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { pad } from "@/components/sections/Head";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="missions">
      {projects.map((p, i) => (
        <a key={p.slug} className="mis rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <div className="mis-h"><span>M-{pad(i + 1)}</span><b><i aria-hidden="true" />Logged</b></div>
          <h3>{p.title}</h3>
          <p>{p.kind}</p>
          <div className="mis-bar" aria-hidden="true"><i /></div>
          <Cover p={p} i={i} />
          <p>{p.summary}</p>
        </a>
      ))}
    </div>
  );
}
