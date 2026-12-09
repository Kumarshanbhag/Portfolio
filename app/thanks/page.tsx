// Where the no-JavaScript contact form lands. The pop-up never comes here.
import { pageMeta } from "@/lib/meta";

const ERRORS: Record<string, string> = {
  invalid: "Some fields weren’t filled in correctly. Go back, check them and send again.",
  bot: "We couldn’t confirm the message came from a person. Go back and try again.",
  limit: "You’ve sent several messages in a short time. Please wait 10 minutes and try again.",
  failed: "Your message couldn’t be sent. Please try again later.",
};

export async function generateMetadata() {
  return { ...pageMeta({ title: "Message sent", description: "Thanks for getting in touch.", path: "/thanks" }), robots: { index: false } };
}

export default async function Thanks({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const msg = error ? (ERRORS[error] ?? ERRORS.failed) : null;
  return (
    <header className="page-head">
      <p className="kick">Contact</p>
      <h1 className="page-title">{msg ? "Message not sent" : "Message sent"}</h1>
      <p className="lead">{msg ?? "Thanks for getting in touch. A confirmation is on its way to your inbox, and you’ll get a reply by email."}</p>
      <div className="cta">
        <a className="btn primary" href={msg ? "/#contact" : "/"}>{msg ? "Back to the form" : "Go to the home page"} <b>→</b></a>
      </div>
    </header>
  );
}
