// Email HTML without a template engine. `html` escapes every interpolated value unless it is itself `html` output,
// so user input can never become markup. Shared frame: 600 px wide, system fonts, neutral colours.
import profile from "@/content/profile.json";

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export class Html {
  constructor(readonly s: string) {}
  toString() {
    return this.s;
  }
}

const part = (v: unknown): string =>
  v instanceof Html ? v.s : Array.isArray(v) ? v.map(part).join("") : String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

export const html = (strings: TemplateStringsArray, ...values: unknown[]) =>
  new Html(strings.reduce((out, s, i) => out + s + (i < values.length ? part(values[i]) : ""), ""));

export type Email = { subject: string; html: string; text: string };

const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
export const muted = "color:#52525b;font-size:14px";
export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "?";

/** A solid dark button; `href` must be a URL this code built, never raw visitor input. */
export const button = (href: string, label: string) =>
  html`<a href="${href}" style="display:inline-block;padding:12px 22px;background:#18181b;color:#ffffff;border-radius:6px;font-weight:600;font-size:15px;text-decoration:none">${label}</a>`;

/** A small outlined link, used for the footer links. */
export const pill = (href: string, label: string) =>
  html`<a href="${href}" style="display:inline-block;margin:0 6px 8px 0;padding:6px 14px;border:1px solid #d4d4d8;border-radius:999px;color:#3f3f46;font-size:13px;font-weight:600;text-decoration:none">${label}</a>`;

/** A grey panel with a small uppercase title, for grouped details. */
export const panel = (title: string, body: Html) =>
  html`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;background:#f4f4f5;border-radius:8px"><tr><td style="padding:16px 18px">
<div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#71717a;margin-bottom:8px">${title}</div>${body}</td></tr></table>`;

/** Label and value rows inside a panel. */
export const rows = (items: [string, Html | string][]) =>
  html`<table role="presentation" cellpadding="0" cellspacing="0">${items.map(
    ([k, v]) => html`<tr><td style="${muted};padding:3px 18px 3px 0;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:3px 0;font-size:15px">${v}</td></tr>`,
  )}</table>`;

/** Shared frame: a dark header with the owner's monogram, name and a label; the white card; an optional footer. */
export const layout = (preview: string, body: Html, { label, footer }: { label: string; footer?: Html }) =>
  html`<!DOCTYPE html>
<html lang="en"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:${font};color:#18181b">
<div style="display:none;max-height:0;overflow:hidden">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden">
<tr><td style="background:#18181b;padding:22px 32px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="width:44px;height:44px;background:#ffffff;border-radius:8px;text-align:center;vertical-align:middle;font-size:16px;font-weight:800;color:#18181b;letter-spacing:.02em">${initials(profile.name)}</td>
<td style="padding-left:14px">
<div style="color:#ffffff;font-size:17px;font-weight:700;letter-spacing:-.01em">${profile.name}</div>
<div style="color:#a1a1aa;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-top:3px">${label}</div>
</td></tr></table>
</td></tr>
<tr><td style="padding:32px;font-size:16px;line-height:1.6">${body}</td></tr>
${footer ? html`<tr><td style="padding:20px 32px 14px;border-top:1px solid #e4e4e7;background:#fafafa;${muted}">${footer}</td></tr>` : ""}
</table>
</td></tr></table>
</body></html>`.s;
