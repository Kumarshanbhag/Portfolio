// Newspaper's projects: short stories in columns, each with its page number.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="np-list">
      {projects.map((p, i) => (
        <a key={p.slug} className="np-s rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span className="num">Page {i + 2}</span>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <small>{p.kind}</small>
        </a>
      ))}
    </div>
  );
}
