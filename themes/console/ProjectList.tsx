// Console's projects: an `ls -l` listing, one directory per project.
import type { Project } from "@/lib/content";

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <div className="ls">
      <div className="ls-h" aria-hidden="true"><span>mode</span><span>name</span><span>about</span><span>stack</span></div>
      {projects.map((p) => (
        <a key={p.slug} className="ls-r rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          <span aria-hidden="true">drwxr-xr-x</span>
          <span className="ls-n">{p.slug}/</span>
          <span>{p.kind}</span>
          <span>{p.tags.slice(0, 3).join(" ")}</span>
        </a>
      ))}
    </div>
  );
}
