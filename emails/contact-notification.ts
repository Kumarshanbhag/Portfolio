// Sent to Kumar for each contact form message. Reply-To is the visitor, so replying goes straight to them.
import type { ContactInput } from "@/lib/validation";
import { html, layout, muted, type Email } from "./layout";

const oneLine = (s: string) => s.replace(/\s+/g, " ");

export function contactNotification(m: ContactInput): Email {
  const rows: [string, string][] = [["Name", m.name], ["Email", m.email], ["Topic", m.topic]];
  const footer = `Reply to this email to answer ${m.name} directly.`;
  return {
    subject: oneLine(`New message: ${m.topic} from ${m.name}`),
    html: layout(
      `${m.topic} from ${m.name}`,
      html`<h1 style="font-size:20px;margin:0 0 16px">New message from your portfolio</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:20px">${rows.map(
        ([k, v]) => html`<tr><td style="${muted};padding:2px 16px 2px 0;vertical-align:top">${k}</td><td style="padding:2px 0">${v}</td></tr>`,
      )}</table>
<div style="white-space:pre-wrap;padding:16px;background:#f4f4f5;border-radius:6px">${m.message}</div>
<p style="${muted};margin:20px 0 0">${footer}</p>`,
    ),
    text: [...rows.map(([k, v]) => `${k}: ${v}`), "", m.message, "", footer].join("\n"),
  };
}
