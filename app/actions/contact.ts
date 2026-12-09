"use server";
// The contact form: validate → honeypot → Turnstile → rate limit → notify Kumar → auto-reply.
// The pop-up calls sendContact; the no-JavaScript form posts to sendContactForm, which redirects to /thanks.
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import profile from "@/content/profile.json";
import { contactAutoReply } from "@/emails/contact-auto-reply";
import { contactNotification } from "@/emails/contact-notification";
import { sendEmail } from "@/lib/email";
import { underLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { checkContact, type ContactErrors } from "@/lib/validation";

export type ContactResult = { ok: true } | { ok: false; reason: "invalid" | "bot" | "limit" | "failed"; errors?: ContactErrors; message: string };

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

const failMessage = () => {
  const email = profile.links.email.trim();
  return email
    ? `Your message couldn’t be sent. Please try again later, or email ${email} directly.`
    : "Your message couldn’t be sent. Please try again later.";
};

async function handle(fd: FormData, needsTurnstile: boolean): Promise<ContactResult> {
  const r = checkContact({ name: str(fd.get("name")), email: str(fd.get("email")), topic: str(fd.get("topic")), message: str(fd.get("message")) });
  if (!r.ok) return { ok: false, reason: "invalid", errors: r.errors, message: "Check the highlighted fields and try again." };
  // Bots that fill the hidden field get the same answer as a real send, so they learn nothing.
  if (str(fd.get("company"))) return { ok: true };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (needsTurnstile && !(await verifyTurnstile(str(fd.get("cf-turnstile-response")), ip)))
    return { ok: false, reason: "bot", message: "We couldn’t confirm you’re not a bot. Complete the check and send again." };
  if (!(await underLimit(ip)))
    return { ok: false, reason: "limit", message: "You’ve sent several messages in a short time. Please wait 10 minutes and try again." };

  const to = process.env.CONTACT_TO_EMAIL;
  try {
    if (!to && process.env.NODE_ENV === "production") throw new Error("CONTACT_TO_EMAIL is not set");
    await sendEmail({ to: to ?? "owner@localhost", replyTo: r.value.email, ...contactNotification(r.value) });
  } catch (e) {
    console.error("Contact notification failed:", e instanceof Error ? e.message : e);
    return { ok: false, reason: "failed", message: failMessage() };
  }
  // Kumar already has the message, so a failed auto-reply is logged but still counts as sent.
  await sendEmail({ to: r.value.email, ...contactAutoReply(r.value, profile.name) }).catch((e) =>
    console.error("Contact auto-reply failed:", e instanceof Error ? e.message : e),
  );
  return { ok: true };
}

export async function sendContact(fd: FormData): Promise<ContactResult> {
  return handle(fd, true);
}

// ponytail: Turnstile needs JavaScript, so this path relies on the honeypot and rate limit alone.
export async function sendContactForm(fd: FormData): Promise<void> {
  const r = await handle(fd, false);
  redirect(r.ok ? "/thanks" : `/thanks?error=${r.reason}`);
}
