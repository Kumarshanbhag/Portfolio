// Vinyl's projects: a track list, side A then side B.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="tracks">
      {projects.map((p, i) => (
        <a key={p.slug} className="trk rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span className="num">{i < 4 ? `A${i + 1}` : `B${i - 3}`}</span>
          <h3>{p.title}</h3>
          <span className="tr-k">{p.kind}</span>
          <span className="tr-t">{p.tags[0] ?? ""}</span>
        </a>
      ))}
    </div>
  );
}
