// Cloudflare Turnstile check, done on the server with the widget's token.

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV !== "production") return true; // skipped in local development only
    console.error("Turnstile check failed: TURNSTILE_SECRET_KEY is not set");
    return false;
  }
  if (!token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      cache: "no-store",
    });
    return ((await r.json()) as { success?: boolean }).success === true;
  } catch (e) {
    console.error("Turnstile check failed:", e instanceof Error ? e.message : e);
    return false;
  }
}
