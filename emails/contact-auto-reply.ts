// Sent to the visitor. It never repeats their message or name, so the form can't be used to send
// arbitrary text to someone else's address. Only the topic (from a fixed list) and Kumar's own details are included.
import experience from "@/content/experience.json";
import profile from "@/content/profile.json";
import { siteUrl } from "@/lib/content";
import type { ContactInput } from "@/lib/validation";
import { html, layout, panel, pill, rows, type Email } from "./layout";

const STEPS = [
  ["Your message is with me", "It reached my inbox the moment you sent it."],
  ["I’ll reply to this address", "Expect an answer at the email address you gave in the form."],
  ["Check your spam folder", "If you don’t see my reply, it may have been filtered there."],
] as const;

export function contactAutoReply(m: Pick<ContactInput, "topic">, from: string): Email {
  const body = `Thanks for getting in touch about “${m.topic}”. I’ve received your message and will reply to this address soon.`;
  const ignore = "If you didn’t send a message through my portfolio, you can ignore this email.";
  const job = experience[0] ? `${experience[0].role} · ${experience[0].company}` : "";
  const links: [string, string][] = [
    ["Portfolio", siteUrl()],
    ["LinkedIn", profile.links.linkedin],
    ["GitHub", profile.links.github],
  ].filter((l): l is [string, string] => /^https?:\/\//.test(l[1]));
  return {
    subject: "Thanks for your message",
    html: layout(
      "Your message was received. Here’s what happens next.",
      html`<h1 style="font-size:24px;line-height:1.25;margin:0 0 14px">Thanks for reaching out</h1>
<p style="margin:0 0 24px">${body}</p>
${panel("Your request", rows([["Topic", m.topic], ["Status", html`<span style="font-weight:700">✓ Received</span>`]]))}
<div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#71717a;margin:0 0 12px">What happens next</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px">${STEPS.map(
        ([t, d], i) => html`<tr><td style="width:28px;height:28px;background:#18181b;color:#ffffff;border-radius:999px;text-align:center;vertical-align:middle;font-size:13px;font-weight:700">${i + 1}</td>
<td style="padding:0 0 0 14px;vertical-align:middle"><div style="font-weight:600;font-size:15px">${t}</div></td></tr>
<tr><td></td><td style="padding:2px 0 14px 14px;color:#52525b;font-size:14px">${d}</td></tr>`,
      )}</table>
<p style="margin:0;line-height:1.4"><span style="font-weight:700">${from}</span>${job ? html`<br><span style="color:#52525b;font-size:14px">${job}</span>` : ""}</p>`,
      {
        label: "Message received",
        footer: html`<div style="margin:0 0 6px">${links.map(([k, v]) => pill(v, k))}</div>
<p style="margin:0 0 6px">${ignore}</p>`,
      },
    ),
    text: [
      "Thanks for reaching out",
      "",
      body,
      "",
      `Topic: ${m.topic}`,
      "Status: Received",
      "",
      "What happens next",
      ...STEPS.map(([t, d], i) => `${i + 1}. ${t}. ${d}`),
      "",
      from,
      ...(job ? [job] : []),
      "",
      ...links.map(([k, v]) => `${k}: ${v}`),
      "",
      ignore,
    ].join("\n"),
  };
}
