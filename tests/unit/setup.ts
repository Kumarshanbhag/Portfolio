// Tests take the browser path through themes/registry.ts (dynamic imports), not the server-only require map.
(globalThis as { window?: unknown }).window ??= globalThis;
