// The contact form's fields, shared by the pop-up and the no-JavaScript form on the home page.
import { TOPICS } from "@/lib/topics";
import type { ContactErrors } from "@/lib/validation";

export function ContactFields({ errors = {} }: { errors?: ContactErrors }) {
  const err = (k: keyof ContactErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": `cm-${k}-e`,
  });
  return (
    <>
      <div className="cm-row">
        <label htmlFor="cm-name">Name</label>
        <input id="cm-name" name="name" autoComplete="name" required minLength={2} maxLength={80} data-autofocus {...err("name")} />
        <span className="cm-err" id="cm-name-e" aria-live="polite">{errors.name}</span>
      </div>
      <div className="cm-row">
        <label htmlFor="cm-email">Email</label>
        <input id="cm-email" name="email" type="email" autoComplete="email" required {...err("email")} />
        <span className="cm-err" id="cm-email-e" aria-live="polite">{errors.email}</span>
      </div>
      <div className="cm-row">
        <label htmlFor="cm-topic">Topic</label>
        <select id="cm-topic" name="topic">
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="cm-row">
        <label htmlFor="cm-msg">Message</label>
        <textarea id="cm-msg" name="message" rows={5} required minLength={20} maxLength={2000} {...err("message")} />
        <span className="cm-err" id="cm-message-e" aria-live="polite">{errors.message}</span>
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cm-company">Company</label>
        <input id="cm-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}
