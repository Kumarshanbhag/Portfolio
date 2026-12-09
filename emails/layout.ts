// Email HTML without a template engine. `html` escapes every interpolated value unless it is itself `html` output,
// so user input can never become markup. Shared frame: 600 px wide, system fonts, neutral colours.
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

export const layout = (preview: string, body: Html) =>
  html`<!DOCTYPE html>
<html lang="en"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:${font};color:#18181b">
<div style="display:none;max-height:0;overflow:hidden">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e4e4e7;border-radius:8px">
<tr><td style="padding:32px;font-size:16px;line-height:1.6">${body}</td></tr>
</table></td></tr></table>
</body></html>`.s;
