"use client";
// /projects/[slug]: one project's summary, highlights and stack, with links to its neighbours.
import type { Project } from "@/lib/content";
import { Cover } from "./Cover";
import { SplitText } from "./Motion";

export function ProjectView({ p, i, prev, next }: { p: Project; i: number; prev?: Project; next?: Project }) {
  const link = /^https?:\/\//i.test(p.link) ? p.link : "";
  return (
    <>
      <header className="page-head">
        <nav className="crumbs rv" aria-label="Breadcrumb">
          <a href="/projects">Projects</a> / <span aria-current="page">{p.title}</span>
        </nav>
        <p className="kick rv">{p.kind || "Project"}</p>
        <SplitText as="h1" className="page-title" text={p.title} />
        {p.summary && <p className="lead rv">{p.summary}</p>}
      </header>
      <Cover p={p} i={i} className="cover-lg rv" />
      <div className="detail">
        <div>
          {p.highlights.length > 0 && (
            <>
              <h2 className="block-h rv">Highlights</h2>
              <ol className="hl">{p.highlights.map((x, k) => <li key={k} className="rv">{x}</li>)}</ol>
            </>
          )}
        </div>
        <aside className="meta rv" aria-label="Project details">
          {p.role && <div><h3>My role</h3><p>{p.role}</p></div>}
          {p.year && <div><h3>Year</h3><p>{p.year}</p></div>}
          {p.tags.length > 0 && (
            <div>
              <h3>Built with</h3>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          <div>
            {link ? (
              <a className="btn primary" href={link} target="_blank" rel="noopener">Open project <b>↗</b></a>
            ) : (
              <a className="btn" href="/#contact">Ask me about it <b>→</b></a>
            )}
          </div>
        </aside>
      </div>
      <nav className="pager rv" aria-label="More projects">
        {prev && (
          <a href={`/projects/${prev.slug}`}><small>← Previous</small><span>{prev.title}</span></a>
        )}
        {next ? (
          <a className="next" href={`/projects/${next.slug}`}><small>Next →</small><span>{next.title}</span></a>
        ) : (
          <a className="next" href="/projects"><small>Back to</small><span>All projects</span></a>
        )}
      </nav>
    </>
  );
}
