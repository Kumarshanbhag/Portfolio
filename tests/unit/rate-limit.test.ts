import { describe, expect, it } from "vitest";
import { LIMIT, underLimit, WINDOW_S } from "@/lib/rate-limit";

describe("contact rate limit (in-memory)", () => {
  it(`allows ${LIMIT} messages per IP, then blocks until the window ends`, async () => {
    const t = 1_000_000;
    for (let i = 0; i < LIMIT; i++) expect(await underLimit("1.1.1.1", t + i)).toBe(true);
    expect(await underLimit("1.1.1.1", t + 10)).toBe(false);
    expect(await underLimit("2.2.2.2", t + 10)).toBe(true); // other IPs are unaffected
    expect(await underLimit("1.1.1.1", t + WINDOW_S * 1000)).toBe(true); // new window
  });
});
