// Contact form rate limit: 3 messages per IP per 10 minutes, as a fixed window.
// Uses Upstash Redis over its REST API when configured; otherwise an in-memory counter, which is fine for local
// development but per-instance only.

export const LIMIT = 3;
export const WINDOW_S = 600;

const mem = new Map<string, { n: number; reset: number }>();

async function hit(key: string, now: number): Promise<number> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const r = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([["INCR", key], ["EXPIRE", key, String(WINDOW_S), "NX"]]),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(`Upstash responded ${r.status}`);
    const [incr] = (await r.json()) as { result: number }[];
    return incr.result;
  }
  let e = mem.get(key);
  if (!e || e.reset <= now) mem.set(key, (e = { n: 0, reset: now + WINDOW_S * 1000 }));
  return ++e.n;
}

/** Counts this attempt and says whether the IP is still within the limit. */
export async function underLimit(ip: string, now = Date.now()): Promise<boolean> {
  try {
    return (await hit(`contact:${ip}`, now)) <= LIMIT;
  } catch (e) {
    // ponytail: fails open so a Redis outage doesn't block real messages; Turnstile and the honeypot still apply.
    console.error("Rate limit check failed:", e instanceof Error ? e.message : e);
    return true;
  }
}
