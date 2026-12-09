"use client";
// The single page: the theme's overview, then About, Experience and Skills, then one closing call to action.
import { sendContactForm } from "@/app/actions/contact";
import type { Content } from "@/lib/content";
import { ContactFields } from "./ContactFields";
import { useLook } from "./LookProvider";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";

export function HomeView({ c }: { c: Content }) {
  const { mod } = useLook();
  return (
    <>
      <section className="home" id="home" data-sec="home" aria-labelledby="home-title">
        <ThemesNote />
        <mod.Home c={c} />
      </section>
      <About c={c} />
      <Experience c={c} />
      <Skills c={c} />
      <section className="band rv" aria-labelledby="band-title">
        <h2 id="band-title">Let’s work together</h2>
        <p>Have a role, a project or a question? I’d like to hear about it.</p>
        <a className="btn primary" href="/#contact">Get in touch <b>→</b></a>
      </section>
      {/* Without JavaScript there is no pop-up: every "Contact" link lands on this form instead. */}
      <noscript>
        <section className="cm-box ns-contact" id="contact" aria-labelledby="ns-contact-title">
          <h2 id="ns-contact-title">{mod.titles.contact}</h2>
          <form id="cm-form" action={sendContactForm}>
            <ContactFields />
            <button type="submit" className="btn primary">Send message <b>→</b></button>
          </form>
        </section>
      </noscript>
    </>
  );
}

/** Always on the home page: tells visitors the site has other designs and where to find them. */
function ThemesNote() {
  const { meta, enabled } = useLook();
  if (enabled.length < 2) return null;
  return (
    <a className="tnote rv" href="/themes">
      <span className="tnote-dots" aria-hidden="true">
        {enabled.slice(0, 6).map((t) => (
          <i key={t.id} style={{ background: t.palettes[0].accent, borderColor: t.palettes[0].bg }} />
        ))}
      </span>
      <span>
        <b>This portfolio comes in {enabled.length} themes.</b> You are viewing {meta.name}. Browse them all, or use the switcher at the bottom left.
      </span>
      <em aria-hidden="true">→</em>
    </a>
  );
}
