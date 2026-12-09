// Departures: an airport flip board of projects, flap stats and a boarding pass to the contact pop-up.
import type { Content } from "@/lib/content";
import { HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="dp-hero">
        <p className="kick rv">Departures — {jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
      </div>
      <div className="sec">
        <SecHead title="Departures" href="/projects" more="All flights" />
        <ProjectList projects={c.projects} />
      </div>
      <StatList c={c} className="dp-stats" />
      <a className="pass rv" href="/#contact" aria-label="Get in touch">
        <div><small>Passenger</small><b>You</b><small>Destination</small><b>{c.profile.name.split(" ")[0]}</b></div>
        <div><small>Boarding</small><b>Now</b><small>Gate</small><b>Contact</b></div>
        <i className="barcode" aria-hidden="true" />
      </a>
    </>
  );
}
