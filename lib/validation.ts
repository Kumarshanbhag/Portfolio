// Contact form rules. The pop-up uses them for instant feedback; the server action checks them again.
// zod/mini keeps this small enough to ship in the browser.
import * as z from "zod/mini";

import { TOPICS } from "./topics";

export { TOPICS };

export const ContactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Enter your name (at least 2 characters)."), z.maxLength(80, "Keep your name under 80 characters.")),
  email: z.pipe(z.string().check(z.trim()), z.email("Enter an email address like name@example.com.")),
  topic: z.enum(TOPICS, "Pick a topic from the list."),
  message: z.string().check(z.trim(), z.minLength(20, "Write a message of at least 20 characters."), z.maxLength(2000, "Keep your message under 2,000 characters.")),
});

export type ContactInput = z.infer<typeof ContactSchema>;
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export function checkContact(data: Record<string, unknown>): { ok: true; value: ContactInput } | { ok: false; errors: ContactErrors } {
  const r = ContactSchema.safeParse(data);
  if (r.success) return { ok: true, value: r.data };
  const errors: ContactErrors = {};
  for (const issue of r.error.issues) {
    const k = issue.path[0] as keyof ContactInput;
    errors[k] ??= issue.message;
  }
  return { ok: false, errors };
}
