// Shared by the React Email previews (`npm run email`): shows a template's finished HTML exactly as it is sent.
// The templates build HTML strings (see layout.ts), so the preview only unwraps the outer <html> element.
import profile from "@/content/profile.json";
import type { ContactInput } from "@/lib/validation";

export const sample: ContactInput = {
  name: "Asha Rao",
  email: "asha@example.com",
  topic: "Freelance project",
  message: "Hello! I saw your portfolio and would like to talk about a project for our insurance team.",
};

export const owner = profile.name;

export function EmailDoc({ html }: { html: string }) {
  const inner = html.replace(/^<!DOCTYPE html>\s*<html[^>]*>/i, "").replace(/<\/html>\s*$/i, "");
  return <html lang="en" dangerouslySetInnerHTML={{ __html: inner }} />;
}
