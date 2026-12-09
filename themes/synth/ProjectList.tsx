// Synthwave's projects: cassette tapes with spinning reels.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="tapes">
      {projects.map((p) => (
        <a key={p.slug} className="tape rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <div className="tape-l"><b>{p.title}</b><span>{p.kind}</span></div>
          <div className="tape-w" aria-hidden="true"><i /><i /></div>
          <small>Side A · {p.tags.slice(0, 2).join(" / ")}</small>
        </a>
      ))}
    </div>
  );
}
