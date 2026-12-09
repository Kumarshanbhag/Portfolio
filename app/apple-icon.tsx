import { ImageResponse } from "next/og";
import profile from "@/content/profile.json";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The owner's initials on a dark square.
export default function Icon() {
  const initials = profile.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f0f0f", color: "#ff4d1c", fontSize: 72, fontWeight: 800 }}>{initials}</div>,
    size,
  );
}
