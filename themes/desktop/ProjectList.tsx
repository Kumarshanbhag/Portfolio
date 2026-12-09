// Desktop's projects: file icons inside a "Projects" window.
import type { Project } from "@/lib/content";

export function Win({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="win rv">
      <div className="win-bar"><span>{title}</span><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /></div>
      <div className="win-b">{children}</div>
    </div>
  );
}

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <Win title="Projects">
      <div className="files">
        {projects.map((p) => (
          <a key={p.slug} className="file rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
            <i aria-hidden="true" />
            <span>{p.title}</span>
            <small>{p.kind}</small>
          </a>
        ))}
      </div>
    </Win>
  );
}
