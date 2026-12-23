// Sent to Kumar for each contact form message. Reply-To is the visitor, so replying goes straight to them.
import { siteUrl } from "@/lib/content";
import type { ContactInput } from "@/lib/validation";
import { button, html, initials, layout, muted, type Email } from "./layout";

const oneLine = (s: string) => s.replace(/\s+/g, " ");

export function contactNotification(m: ContactInput): Email {
  const name = oneLine(m.name);
  // The address passed zod's email check, so it can't carry another scheme or extra mailto fields.
  const mailto = `mailto:${m.email}`;
  const reply = `${mailto}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`;
  const site = siteUrl();
  const footer = `Sent by the contact form on ${site.replace(/^https?:\/\//, "")}. Hitting Reply also answers ${m.email}.`;
  return {
    subject: oneLine(`New message: ${m.topic} from ${m.name}`),
    html: layout(
      `${m.topic} from ${name}`,
      html`<span style="display:inline-block;padding:4px 12px;border:1px solid #d4d4d8;border-radius:999px;font-size:13px;font-weight:600;color:#3f3f46">${m.topic}</span>
<h1 style="font-size:22px;line-height:1.3;margin:14px 0 20px">You have a new message</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px"><tr>
<td style="width:44px;height:44px;background:#e4e4e7;border-radius:999px;text-align:center;vertical-align:middle;font-weight:700;color:#3f3f46">${initials(m.name)}</td>
<td style="padding-left:14px;line-height:1.4"><div style="font-weight:700">${name}</div><a href="${mailto}" style="${muted};text-decoration:none">${m.email}</a></td>
</tr></table>
<div style="white-space:pre-wrap;margin:0 0 24px;padding:16px 18px;background:#f4f4f5;border-left:3px solid #18181b;border-radius:0 8px 8px 0">${m.message}</div>
<p style="margin:0">${button(reply, `Reply to ${name}`)}</p>`,
      { label: "New message from your portfolio", footer: html`<p style="margin:0 0 6px">${footer}</p>` },
    ),
    text: [`You have a new message from ${name}`, "", `Topic: ${m.topic}`, `Email: ${m.email}`, "", m.message, "", footer].join("\n"),
  };
}
