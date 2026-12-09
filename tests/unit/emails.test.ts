import { describe, expect, it } from "vitest";
import { contactAutoReply } from "@/emails/contact-auto-reply";
import { contactNotification } from "@/emails/contact-notification";

const m = { name: "Asha <b>Rao</b>", email: "asha@example.com", topic: "Collaboration" as const, message: "Hello!\n<script>alert(1)</script> Let's talk about a project." };

describe("email templates", () => {
  it("notification escapes the visitor's input", () => {
    const e = contactNotification(m);
    const { html } = e;
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<b>Rao</b>");
    expect(html).toMatchSnapshot();
    expect(e.text).toMatchSnapshot();
    expect(e.subject).toBe("New message: Collaboration from Asha <b>Rao</b>");
  });

  it("subject can't carry extra header lines", () => {
    expect(contactNotification({ ...m, name: "Asha\r\nBcc: x@y.z" }).subject).not.toMatch(/[\r\n]/);
  });

  it("auto-reply never includes the visitor's name or message", () => {
    const e = contactAutoReply(m, "Kumar Shanbhag");
    const { html } = e;
    for (const out of [html, e.text, e.subject]) {
      expect(out).not.toContain("Asha");
      expect(out).not.toContain("alert");
    }
    expect(html).toMatchSnapshot();
    expect(e.text).toMatchSnapshot();
  });
});
