"use client";
// The contact pop-up. Same fields and behaviour in every theme; only its title comes from the theme.
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type ContactResult } from "@/app/actions/contact";
import { checkContact } from "@/lib/validation";
import { ContactFields } from "./ContactFields";
import type { ContactLink } from "@/lib/links";
import { useLook } from "./LookProvider";
import { onBackdrop, useModal } from "./useModal";

const FIELDS = ["name", "email", "message"] as const;

export function ContactDialog({ open, onClose, links }: { open: boolean; onClose: () => void; links: ContactLink[] }) {
  const { mod } = useLook();
  const ref = useModal(open, onClose);
  return (
    <dialog className="cmodal" ref={ref} aria-labelledby="cm-t" aria-modal="true" onClick={onBackdrop}>
      <div className="cm-box">
        <div className="cm-head">
          <div>
            <p className="kick">Contact</p>
            <h2 id="cm-t">{mod.titles.contact}</h2>
          </div>
          <button type="button" className="ibtn" aria-label="Close" onClick={() => ref.current?.close()}>
            ✕
          </button>
        </div>
        <p className="cm-lead">Have a role, a project or a question? Send a message and you’ll get a reply by email.</p>
        {open && <ContactForm />}
        {links.length > 0 && (
          <>
            <p className="cm-or">Or reach me directly</p>
            <ul className="cm-links">
              {links.map((c) => (
                <li key={c.label}>
                  <span>{c.label}</span>
                  <a href={c.href} target="_blank" rel="noopener">{c.text}</a>
                  <CopyButton text={c.copy} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </dialog>
  );
}

function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setLabel("Copied"),
      () => setLabel("Copy failed"),
    ).finally(() => setTimeout(() => setLabel("Copy"), 1600));
  return <button type="button" className="copy-btn" onClick={copy}>{label}</button>;
}

/** The form itself; mounted only while the pop-up is open, so each opening starts clean. */
function ContactForm() {
  const [state, act, pending] = useActionState(async (prev: FormState, fd: FormData): Promise<FormState> => {
    const r = checkContact(Object.fromEntries(fd));
    if (!r.ok) return { n: prev.n + 1, ok: false, reason: "invalid", errors: r.errors, message: "" };
    try {
      return { n: prev.n + 1, ...(await sendContact(fd)) };
    } catch {
      return { n: prev.n + 1, ok: false, reason: "failed", message: "Your message couldn’t be sent. Check your connection and try again." };
    }
  }, { n: 0, ok: false, reason: "invalid", message: "" });
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const errors = (!state.ok && state.errors) || {};

  // After each attempt, move focus to the confirmation or to the first field that needs fixing.
  useEffect(() => {
    if (!state.n) return;
    if (state.ok) return done.current?.focus();
    const first = FIELDS.find((f) => state.errors?.[f]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }, [state]);

  if (state.ok)
    return (
      <div className="cm-done" role="status" tabIndex={-1} ref={done}>
        <h3>Message sent</h3>
        <p>Thanks for getting in touch. A confirmation is on its way to your inbox, and you’ll get a reply by email.</p>
      </div>
    );

  return (
    <form id="cm-form" noValidate action={act} ref={form}>
      <ContactFields errors={errors} />
      <Turnstile key={state.n} />
      <p className={`cm-status${!state.ok && state.message ? " warn" : ""}`} role="status">{!state.ok && state.message}</p>
      <button type="submit" className="btn primary" disabled={pending}>
        {pending ? "Sending…" : "Send message"} <b>→</b>
      </button>
    </form>
  );
}

type FormState = ContactResult & { n: number };

/** Cloudflare Turnstile, loaded the first time the form opens. Remounted after each attempt for a fresh token. */
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
let script: Promise<void> | undefined;
declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: { sitekey: string }) => string; remove: (id: string) => void };
  }
}

function Turnstile() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!SITE_KEY) return;
    script ??= new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.onload = () => ok();
      s.onerror = fail;
      document.head.append(s);
    });
    let id: string | undefined;
    let live = true;
    script.then(() => {
      if (live && ref.current && window.turnstile) id = window.turnstile.render(ref.current, { sitekey: SITE_KEY });
    }, () => (script = undefined));
    return () => {
      live = false;
      if (id) window.turnstile?.remove(id);
    };
  }, []);
  return SITE_KEY ? <div ref={ref} className="cm-ts" /> : null;
}
