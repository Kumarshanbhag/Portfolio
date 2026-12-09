// Console: the overview is a terminal session, one command per block.
import type { Content } from "@/lib/content";
import { HeroName, stats } from "@/components/Hero";
import { Mock } from "@/components/Cover";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

function Prompt({ me, children }: { me: string; children?: React.ReactNode }) {
  return (
    <p className="tty-c">
      <span>{me}@portfolio</span>:<b>~</b>$ {children}
    </p>
  );
}

function Cmd({ me, cmd, children }: { me: string; cmd: string; children: React.ReactNode }) {
  return (
    <div className="tty rv">
      <Prompt me={me}>{cmd}</Prompt>
      <div className="tty-o">{children}</div>
    </div>
  );
}

export default function Home({ c }: { c: Content }) {
  const me = c.profile.name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, "") || "dev";
  const st = stats(c);
  const shot = c.projects.find((p) => p.image); // the "open" step shows the first project with a screenshot
  const key = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return (
    <div className="term">
      <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>{me}@portfolio: ~</span></div>
      <div className="term-body">
        <Cmd me={me} cmd="whoami">
          <HeroName c={c} />
          <Rotator roles={c.profile.roles} />
          {c.profile.headline && <p className="hero-head">{c.profile.headline}</p>}
        </Cmd>
        {st.length > 0 && (
          <Cmd me={me} cmd="cat stats.json">
            <pre className="json">
              {"{\n"}
              {st.map((s, i) => (
                <span key={i}>
                  {"  "}<b>&quot;{key(s.label)}&quot;</b>: <i>&quot;{s.value}&quot;</i>{i < st.length - 1 ? ",\n" : "\n"}
                </span>
              ))}
              {"}"}
            </pre>
          </Cmd>
        )}
        <Cmd me={me} cmd="ls -l projects/"><ProjectList projects={c.projects} /></Cmd>
        {shot && (
          <Cmd me={me} cmd={`open projects/${shot.slug}`}>
            <a className="cover term-cov" href={`/projects/${shot.slug}`} aria-label={shot.title}><Mock p={shot} /></a>
          </Cmd>
        )}
        <Cmd me={me} cmd="./contact.sh">
          <div className="cta">
            <a className="btn primary" href="/#contact">Get in touch <b>→</b></a>
            <a className="btn" href="/#about">About me</a>
          </div>
        </Cmd>
        <div aria-hidden="true"><Prompt me={me}><i className="caret" /></Prompt></div>
      </div>
    </div>
  );
}
