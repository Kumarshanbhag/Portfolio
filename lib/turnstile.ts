// Cloudflare Turnstile check, done on the server with the widget's token.

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production"; // skipped in local development only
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
