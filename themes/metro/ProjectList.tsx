// Metro's projects: lines with a roundel and the stack as a row of stations.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="lines">
      {projects.map((p, i) => (
        <a key={p.slug} className="line rv" href={`/projects/${p.slug}`} hidden={show && !show(p)} style={{ "--lc": `hsl(${(i * 51 + 350) % 360} 72% 46%)` } as React.CSSProperties}>
          <b className="roundel">L{i + 1}</b>
          <div>
            <h3>{p.title}</h3>
            <p>{p.kind}</p>
            <ul className="stops">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </a>
      ))}
    </div>
  );
}
