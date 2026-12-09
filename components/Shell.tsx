"use client";
// Everything around the page content: nav, footer, overlays, backdrop, the page-transition curtain and the
// scroll-driven effects. Links are plain <a> elements (so the site works without JavaScript); one click handler
// here turns them into section scrolls, the contact pop-up or animated route changes.
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "framer-motion/dom/mini";
import type { ContactLink } from "@/lib/links";
import { useLook } from "./LookProvider";
import { fitText, useReveal } from "./Motion";
import { Nav } from "./Nav";
import { SECTIONS } from "./ScrollSpy";
import { ThemeSwitcher } from "./ThemeSwitcher";

const Backdrop = dynamic(() => import("./Backdrop"), { ssr: false });
// The overlays (and the form validation) load the first time they are opened, keeping them out of the first page load.
const ContactDialog = dynamic(() => import("./ContactDialog").then((m) => m.ContactDialog), { ssr: false });
const CustomizePanel = dynamic(() => import("./CustomizePanel").then((m) => m.CustomizePanel), { ssr: false });
const QuickJump = dynamic(() => import("./QuickJump").then((m) => m.QuickJump), { ssr: false });

type Props = {
  children: React.ReactNode;
  name: string;
  headline: string;
  links: ContactLink[];
  projects: { slug: string; title: string }[];
};

const isSection = (s: string): s is (typeof SECTIONS)[number] => (SECTIONS as readonly string[]).includes(s);

/** Scroll to a section of the single page; its scroll-margin keeps it clear of the sticky bar. */
function scrollToSection(id: string, calm: boolean) {
  const behavior = calm ? "auto" : "smooth";
  if (id === "home") window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export function Shell({ children, name, headline, links, projects }: Props) {
  const { look, meta, mod, calm } = useLook();
  const router = useRouter();
  const path = usePathname();
  const [contact, setContact] = useState(false);
  const [custom, setCustom] = useState(false);
  const [jump, setJump] = useState(false);
  const [menu, setMenu] = useState(false);
  const [label, setLabel] = useState("");
  // Each overlay mounts on its first opening and then stays mounted, so closing can animate and return focus.
  const [used, setUsed] = useState({ contact: false, custom: false, jump: false });
  if ((contact && !used.contact) || (custom && !used.custom) || (jump && !used.jump))
    setUsed({ contact: used.contact || contact, custom: used.custom || custom, jump: used.jump || jump });
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const closeContact = useCallback(() => setContact(false), []);
  const closeCustom = useCallback(() => setCustom(false), []);
  const closeJump = useCallback(() => setJump(false), []);

  const routeName = useCallback(
    (p: string) => (p === "/" ? "Home" : p === "/projects" ? "Projects" : p === "/themes" ? "Themes" : projects.find((x) => `/projects/${x.slug}` === p)?.title ?? ""),
    [projects],
  );

  /** Cover the screen in the theme's curtain, swap the page halfway, then uncover. */
  const transition = useCallback(
    async (to: string) => {
      const el = curtain.current;
      if (calm || !el || busy.current) return router.push(to);
      busy.current = true;
      const t = mod.transition;
      setLabel(t.label ? routeName(to.split("#")[0]) : "");
      el.style.visibility = "visible";
      const ease: [number, number, number, number] = [0.65, 0, 0.35, 1];
      const opts = { duration: t.total / 1000, times: [0, 0.42, 0.58, 1], ease };
      const runs = [];
      if (t.kind === "doors") {
        runs.push(animate(el.querySelector(".door.l")!, { transform: ["translateX(-101%)", "none", "none", "translateX(-101%)"] }, opts));
        runs.push(animate(el.querySelector(".door.r")!, { transform: ["translateX(101%)", "none", "none", "translateX(101%)"] }, opts));
      } else if (t.kind === "flick") {
        // A neon sign stuttering on and off, in hard steps.
        runs.push(animate(el, { opacity: [0, 1, 0.3, 1, 1, 0.4, 0], transform: "none" }, { duration: t.total / 1000, times: [0, 0.1, 0.2, 0.3, 0.6, 0.75, 1], ease: "linear" }));
      } else {
        const kf = {
          up: { transform: ["translateY(100%)", "none", "none", "translateY(-100%)"] },
          down: { transform: ["translateY(-100%)", "none", "none", "translateY(100%)"] },
          x: { transform: ["translateX(-100%)", "none", "none", "translateX(100%)"] },
          fade: { opacity: [0, 1, 1, 0], transform: ["none", "none", "none", "none"] },
          // A page turning: grows from the left edge, then leaves by the right. The origin only flips while it is full width.
          page: { transform: ["scaleX(0)", "none", "none", "scaleX(0)"], transformOrigin: ["left", "left", "right", "right"] },
          // A flap folding down from the top, then up and away at the bottom.
          fold: { transform: ["scaleY(0)", "none", "none", "scaleY(0)"], transformOrigin: ["top", "top", "bottom", "bottom"] },
        }[t.kind];
        runs.push(animate(el, kf, opts));
      }
      const lab = el.querySelector<HTMLElement>(".tr-label");
      if (lab) runs.push(animate(lab, { opacity: [0, 0, 1, 1, 0, 0], transform: ["translateY(16px)", "translateY(16px)", "none", "none", "translateY(-16px)", "translateY(-16px)"] }, { duration: t.total / 1000, times: [0, 0.26, 0.44, 0.58, 0.76, 1] }));
      setTimeout(() => router.push(to), t.swapAt);
      await Promise.all(runs);
      el.style.visibility = "hidden";
      busy.current = false;
    },
    [calm, mod.transition, routeName, router],
  );

  const go = useCallback(
    (href: string) => {
      const url = new URL(href, location.href);
      setMenu(false);
      if (url.hash === "#contact") return setContact(true);
      const sec = url.hash.slice(1);
      if (url.pathname === location.pathname) {
        if (url.pathname === "/" && isSection(sec)) {
          history.replaceState(null, "", "#" + sec);
          scrollToSection(sec, calm);
        } else if (!url.hash) window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
        return;
      }
      transition(url.pathname + url.hash);
    },
    [calm, transition],
  );

  // One handler for every internal link on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const samePageAnchor = url.pathname === location.pathname && url.hash && !isSection(url.hash.slice(1)) && url.hash !== "#contact";
      if (samePageAnchor) return; // e.g. the skip link
      e.preventDefault();
      go(a.href);
    };
    const prefetch = (e: Event) => {
      const a = (e.target as Element).closest?.("a");
      if (a && a.origin === location.origin && a.pathname !== location.pathname) router.prefetch(a.pathname);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", prefetch);
    document.addEventListener("focusin", prefetch);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", prefetch);
      document.removeEventListener("focusin", prefetch);
    };
  }, [go, router]);

  // Opening /#contact directly: show the page, open the pop-up, and put the hash back to #home.
  useEffect(() => {
    const check = () => {
      if (location.hash !== "#contact") return;
      history.replaceState(null, "", location.pathname === "/" ? "#home" : location.pathname);
      setContact(true);
    };
    check();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, []);

  // Ctrl/⌘ K toggles quick jump.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setJump((j) => !j);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useReveal(path + look.theme, calm);
  useScrollEffects(path + look.theme + look.nav);

  const handle = name.split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, "") || "dev";
  const file = path === "/" ? "index" : path.slice(1);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {meta.fx && <Backdrop key={look.theme + look.pal} mode={meta.fx[0]} strength={meta.fx[1]} calm={calm} paletteKey={look.theme + look.pal} />}
      <div className="deco" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i />
      </div>
      <div className="progress" aria-hidden="true"><span /></div>
      <div className="tr" ref={curtain} aria-hidden="true">
        <i className="door l" />
        <i className="door r" />
        <b className="tr-label">{label}</b>
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav name={name} headline={headline} menuOpen={menu} setMenu={setMenu} onJump={() => setJump(true)} onCustomize={() => (setMenu(false), setCustom(true))} />
      <div className="app">
        <main id="main" className="view" tabIndex={-1} data-path={`~/${handle}/${file}.md`}>
          {children}
        </main>
        <footer className="foot">
          <div className="wordmark" aria-hidden="true">{name}</div>
          <div className="foot-row">
            <span>© {new Date().getFullYear()} {name}</span>
            <a href="/themes">Theme: {meta.name} / {meta.palettes[look.pal]?.name} — see all themes</a>
            <span>Press Ctrl K to jump anywhere</span>
          </div>
        </footer>
      </div>
      <BackToTop calm={calm} />
      <ThemeSwitcher />
      {used.contact && <ContactDialog open={contact} onClose={closeContact} links={links} />}
      {used.custom && <CustomizePanel open={custom} onClose={closeCustom} />}
      {used.jump && <QuickJump open={jump} onClose={closeJump} projects={projects} go={go} />}
    </>
  );
}

/** Reading progress bar, scrubbed paragraphs, the timeline fill and the bar height for scroll offsets. */
function useScrollEffects(key: string) {
  useEffect(() => {
    const h = document.documentElement;
    let raf = 0;
    const measure = () => {
      const b = document.querySelector<HTMLElement>(".bar");
      let off = 16;
      if (b) {
        const rc = b.getBoundingClientRect();
        const pos = getComputedStyle(b).position;
        if ((pos === "sticky" || pos === "fixed") && rc.width > innerWidth * 0.6) off = Math.max(16, rc.bottom + 12);
      }
      h.style.setProperty("--sm", off + "px");
      fitText();
    };
    const run = () => {
      raf = 0;
      const y = scrollY;
      const max = h.scrollHeight - innerHeight;
      const bar = document.querySelector<HTMLElement>(".progress span");
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
      document.querySelector(".totop")?.classList.toggle("show", y > 600);
      document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const q = Math.max(0, Math.min(1, (innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.3)));
        const n = Math.round(q * el.children.length);
        Array.from(el.children).forEach((s, i) => s.classList.toggle("lit", i < n));
      });
      const tl = document.querySelector<HTMLElement>(".timeline");
      if (tl) {
        const r = tl.getBoundingClientRect();
        tl.style.setProperty("--tl", Math.max(0, Math.min(1, (innerHeight * 0.75 - r.top) / Math.max(1, r.height))).toFixed(3));
      }
    };
    const onScroll = () => (raf ||= requestAnimationFrame(run));
    let rs: ReturnType<typeof setTimeout>;
    const onResize = () => (clearTimeout(rs), (rs = setTimeout(() => (measure(), run()), 150)));
    measure();
    // Arriving at /#experience (or the theme changing under it): land on that section once headings are fitted.
    const id = location.pathname === "/" ? location.hash.slice(1) : "";
    if (isSection(id) && id !== "home") document.getElementById(id)?.scrollIntoView({ block: "start" });
    run();
    document.fonts?.ready.then(measure);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [key]);
}

function BackToTop({ calm }: { calm: boolean }) {
  return (
    <button type="button" className="totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })}>
      ↑
    </button>
  );
}

/** A soft dot that trails the mouse and grows over links (fine pointers only, off in Calm mode). */
function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      ref.current?.classList.toggle("hot", !!(e.target as Element).closest?.("a,button"));
    };
    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      if (ref.current) ref.current.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => (removeEventListener("pointermove", move), cancelAnimationFrame(raf));
  }, []);
  return <div className="cur" ref={ref} aria-hidden="true" />;
}
