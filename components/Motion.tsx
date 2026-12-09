"use client";
// Small motion pieces shared by every theme. All of them sit still in Calm mode.
import { useEffect, useRef, useState } from "react";
import { useLook } from "./LookProvider";

/** A big heading whose words rise in (or, in the console theme, decode from noise). Keeps its full text as its name. */
export function SplitText({ as: Tag, text, className, id }: { as: "h1" | "h2"; text: string; className: string; id?: string }) {
  const { meta, calm } = useLook();
  const scramble = meta.split === "scramble" && !calm;
  const shown = useScramble(text, scramble);
  if (calm) return <Tag className={className} id={id}>{text}</Tag>;
  return (
    <Tag className={className} id={id} aria-label={text}>
      {scramble ? (
        <span aria-hidden="true">{shown}</span>
      ) : (
        text.split(" ").map((w, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="wd" aria-hidden="true">
              <span className="ch" style={{ "--c": i } as React.CSSProperties}>{w}</span>
            </span>
          </span>
        ))
      )}
    </Tag>
  );
}

function useScramble(text: string, on: boolean) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (!on) return;
    const glyphs = "/\\[]{}<>=+-_#01";
    const total = Math.max(12, Math.min(26, text.length * 1.5));
    let f = 0;
    const id = setInterval(() => {
      const done = Math.floor((f / total) * text.length);
      let s = text.slice(0, done);
      for (let i = done; i < text.length; i++) s += text[i] === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)];
      setShown(f++ < total ? s : text);
      if (f > total) clearInterval(id);
    }, 36);
    return () => clearInterval(id);
  }, [text, on]);
  return shown;
}

/** "I build <phrase>", cycling through the profile's phrases. */
export function Rotator({ roles }: { roles: string[] }) {
  const { calm } = useLook();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (calm || roles.length < 2) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      const el = ref.current;
      if (!el?.animate) return;
      const out = el.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-45%)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" });
      out.onfinish = () => {
        setI((n) => (n + 1) % roles.length);
        out.cancel();
        el.animate([{ transform: "translateY(45%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: "cubic-bezier(.16,1,.3,1)" });
        t = setTimeout(next, 3000);
      };
    };
    t = setTimeout(next, 3200);
    return () => clearTimeout(t);
  }, [calm, roles.length]);
  if (!roles.length) return <span />;
  return (
    <p className="hero-role rv" aria-label={`I build ${roles.join(", ")}`}>
      I build{" "}
      <span className="rot" ref={ref} aria-hidden="true">
        {roles[i]}
      </span>
    </p>
  );
}

/** A stat value like "6+" that counts up from 0 the first time it scrolls into view. */
export function Count({ value, className = "stat-v" }: { value: string; className?: string }) {
  const { calm } = useLook();
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const m = /^(\d+)(.*)$/.exec(value.trim());
    const el = ref.current;
    if (calm || !m || !el || !("IntersectionObserver" in window)) return;
    const n = +m[1];
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const q = Math.min(1, (t - t0) / 1400);
        setShown(Math.round(n * (1 - Math.pow(1 - q, 3))) + m[2]);
        if (q < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => (io.disconnect(), cancelAnimationFrame(raf));
  }, [value, calm]);
  return <span className={className} ref={ref}>{shown}</span>;
}

/** A paragraph whose words light up as it scrolls past (the scroll handler in Shell toggles .lit). */
export function Scrub({ text, className = "big-p" }: { text: string; className?: string }) {
  return (
    <p className={`${className} scrub`} data-scrub="">
      {text.split(" ").map((w, i) => (
        <span key={i}>{(i ? " " : "") + w}</span>
      ))}
    </p>
  );
}

/** A decorative ticker of words. */
export function Marquee({ items, rev }: { items: string[]; rev?: boolean }) {
  if (!items.length) return null;
  const run = items.map((s, i) => <span key={i}>{s}</span>);
  return (
    <div className={`mq${rev ? " rev" : ""}`} aria-hidden="true">
      <div className="mq-track">
        {run}
        {run}
        {run}
        {run}
      </div>
    </div>
  );
}

/** Scroll-driven bits: reveal-on-scroll (.rv → .on) and heading fitting, re-run whenever the page or theme changes. */
export function useReveal(key: string, calm: boolean) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main .rv:not(.on)"));
    fitText();
    if (calm || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver(
      (ents) => {
        let k = 0;
        ents.forEach((en) => {
          if (!en.isIntersecting) return;
          (en.target as HTMLElement).style.setProperty("--d", Math.min(k++, 10) * 80 + "ms");
          en.target.classList.add("on");
          io.unobserve(en.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [key, calm]);
}

/** Shrinks oversized display headings until their longest word fits the column. */
export function fitText() {
  document.querySelectorAll<HTMLElement>(".hero-name,.page-title,.sec-title,.band h2,.wordmark").forEach((el) => {
    el.style.fontSize = "";
    const wds = Array.from(el.querySelectorAll<HTMLElement>(".wd"));
    const over = () => el.scrollWidth > el.clientWidth + 1 || wds.some((w) => w.offsetWidth > el.clientWidth + 1);
    let fs = parseFloat(getComputedStyle(el).fontSize);
    for (let n = 0; over() && n < 28; n++) el.style.fontSize = (fs *= 0.95) + "px";
  });
}
