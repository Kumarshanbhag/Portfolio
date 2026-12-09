// Bento: the overview is a mosaic of tiles — hero, stats, three projects, a link to all projects and a short intro.
import type { Content, Project } from "@/lib/content";
import { Cta, HeroName, kicker, stats } from "@/components/Hero";
import { Cover } from "@/components/Cover";
import { Count, Rotator } from "@/components/Motion";

const Tile = ({ p, i, wide }: { p: Project; i: number; wide?: boolean }) => (
  <a className={`tl tl-proj rv${wide ? " w2" : ""}`} href={`/projects/${p.slug}`}>
    <Cover p={p} i={i} />
    <div className="tl-cap">
      <h3>{p.title}</h3>
      <p>{p.kind}</p>
    </div>
  </a>
);

export default function Home({ c }: { c: Content }) {
  const st = stats(c);
  return (
    <div className="mosaic">
      <div className="tl tl-hero rv">
        <span className="kick">{kicker(c)}</span>
        <div>
          <HeroName c={c} />
          <Rotator roles={c.profile.roles} />
        </div>
        <Cta />
      </div>
      {st.map((s, i) => (
        <div key={i} className={`tl tl-stat rv${i === st.length - 1 && st.length % 2 ? " lastodd" : ""}`}>
          <Count value={s.value} />
          <span className="stat-l">{s.label}</span>
        </div>
      ))}
      {c.projects.slice(0, 3).map((p, i) => <Tile key={p.slug} p={p} i={i} wide={i === 0} />)}
      <a className="tl tl-all w2 rv" href="/projects">
        <h2>All {c.projects.length} projects</h2>
        <span aria-hidden="true">→</span>
      </a>
      <div className="tl w2 rv">
        <h2>About</h2>
        <p className="tl-p">{c.profile.headline}</p>
        <a className="more" href="/#about">More about me <b>→</b></a>
      </div>
    </div>
  );
}
