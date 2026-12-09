// Space's projects: planets, each a different hue, bobbing on a star map.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="planets">
      {projects.map((p, i) => (
        <a key={p.slug} className="planet rv" href={`/projects/${p.slug}`} hidden={show && !show(p)} style={{ "--h": (i * 47 + 210) % 360 } as React.CSSProperties}>
          <i className="orb" aria-hidden="true" />
          <h3>{p.title}</h3>
          <p>{p.kind}</p>
        </a>
      ))}
    </div>
  );
}
