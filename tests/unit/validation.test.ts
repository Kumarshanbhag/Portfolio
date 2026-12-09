import { describe, expect, it } from "vitest";
import { checkContact } from "@/lib/validation";

const good = { name: "Asha Rao", email: "asha@example.com", topic: "Collaboration", message: "Hello, I would like to talk about a project." };

describe("contact form validation", () => {
  it("accepts a complete message and trims spaces", () => {
    const r = checkContact({ ...good, name: "  Asha Rao  " });
    expect(r.ok && r.value.name).toBe("Asha Rao");
  });

  it("reports one clear error per field for an empty form", () => {
    const r = checkContact({ name: "", email: "", topic: "Collaboration", message: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "message", "name"]);
  });

  it.each([
    ["name too short", { name: "A" }, "name"],
    ["name too long", { name: "x".repeat(81) }, "name"],
    ["bad email", { email: "asha@" }, "email"],
    ["unknown topic", { topic: "Sales pitch" }, "topic"],
    ["message too short", { message: "Too short." }, "message"],
    ["message too long", { message: "x".repeat(2001) }, "message"],
  ])("rejects %s", (_, patch, field) => {
    const r = checkContact({ ...good, ...patch });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors).toHaveProperty(field);
  });

  it("accepts the limits exactly", () => {
    expect(checkContact({ ...good, name: "Al", message: "x".repeat(20) }).ok).toBe(true);
    expect(checkContact({ ...good, name: "x".repeat(80), message: "x".repeat(2000) }).ok).toBe(true);
  });
});
