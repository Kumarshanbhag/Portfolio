"use client";
import type { Content } from "@/lib/content";
import { useLook } from "../LookProvider";
import { BLOCKS } from "./blocks";
import { Head } from "./Head";

type Fact = Content["about"]["facts"][number];

function Facts({ facts, cls }: { facts: Fact[]; cls: string }) {
  if (!facts.length) return null;
  return (
    <dl className={`${cls} rv`}>
      {facts.map((f, i) => (
        <div key={i}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** About on the single page: the full story, quick facts, how I work and interests, in the theme's layout. */
export function About({ c }: { c: Content }) {
  const { mod } = useLook();
  const a = c.about;
  const v = mod.sections.about;
  const facts = a.facts.filter((f) => f.value);
  const story = a.story.map((s, i) => <p key={i}>{s}</p>);
  const principles = a.principles.filter((x) => x.title);
  const Block = BLOCKS[v];
  return (
    <section className="one-sec" id="about" data-sec="about" aria-labelledby="about-title">
      <Head i={2} name="About" title={mod.titles.about} id="about-title" />
      {v === 0 && (
        <div className="about-grid">
          <div className="story rv">{story}</div>
          <Facts facts={facts} cls="facts" />
        </div>
      )}
      {v === 1 && (
        <div className="ab1">
          <div className="story rv">{story}</div>
          <Facts facts={facts} cls="facts frow" />
        </div>
      )}
      {v === 2 && (
        <>
          <ol className="npar">{a.story.map((s, i) => <li key={i} className="rv">{s}</li>)}</ol>
          <div className="block"><Facts facts={facts} cls="ftiles" /></div>
        </>
      )}
      {v === 3 && (
        <>
          <Facts facts={facts} cls="ftiles" />
          <div className="cols2 story rv">{story}</div>
        </>
      )}
      {principles.length > 0 && (
        <section className="block" aria-labelledby="about-how">
          <h3 className="block-h rv" id="about-how">How I work</h3>
          <Block items={principles} />
        </section>
      )}
      {a.interests.length > 0 && (
        <section className="block" aria-labelledby="about-out">
          <h3 className="block-h rv" id="about-out">Outside work</h3>
          <ul className="chips rv">{a.interests.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </section>
      )}
    </section>
  );
}
