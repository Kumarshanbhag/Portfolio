// Sent to the visitor. It never repeats their message or name, so the form can't be used to send
// arbitrary text to someone else's address. Only the topic, which comes from a fixed list, is included.
import type { ContactInput } from "@/lib/validation";
import { html, layout, muted, type Email } from "./layout";

export function contactAutoReply(m: Pick<ContactInput, "topic">, from: string): Email {
  const body = `Thanks for getting in touch about “${m.topic}”. I’ve received your message and will reply to this address soon.`;
  const ignore = "If you didn’t send a message through my portfolio, you can ignore this email.";
  return {
    subject: "Thanks for your message",
    html: layout(
      "Your message was received.",
      html`<p style="margin:0 0 16px">Hi,</p>
<p style="margin:0 0 16px">${body}</p>
<p style="margin:0 0 24px">— ${from}</p>
<p style="${muted};margin:0">${ignore}</p>`,
    ),
    text: ["Hi,", "", body, "", `— ${from}`, "", ignore].join("\n"),
  };
}
