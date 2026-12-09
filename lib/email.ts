// Sends one email through Resend's REST API. Without RESEND_API_KEY in development, the email is printed instead.
import type { Email } from "@/emails/layout";

export async function sendEmail({ to, replyTo, subject, html, text }: Email & { to: string; replyTo?: string }): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key && process.env.NODE_ENV !== "production") {
    console.info(`[email preview] to ${to}: ${subject}\n${text}`);
    return;
  }
  if (!key || !from) throw new Error("Email is not configured (RESEND_API_KEY / CONTACT_FROM_EMAIL)");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html, text, ...(replyTo && { reply_to: replyTo }) }),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Resend responded ${r.status}: ${(await r.text()).slice(0, 200)}`);
}
