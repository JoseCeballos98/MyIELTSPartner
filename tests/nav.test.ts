import { describe, expect, it } from "vitest";

import { NAV_ITEMS } from "@/lib/nav";

describe("primary navigation", () => {
  it("links Home, Dashboard, and Writing as enabled", () => {
    const enabled = NAV_ITEMS.filter((i) => i.enabled).map((i) => i.label);
    expect(enabled).toEqual(["Home", "Dashboard", "Writing"]);
  });

  it("marks Reading, Listening, and Speaking as disabled (coming soon)", () => {
    const disabled = NAV_ITEMS.filter((i) => !i.enabled).map((i) => i.label);
    expect(disabled).toEqual(["Reading", "Listening", "Speaking"]);
  });

  it("routes every item under its own top-level path", () => {
    for (const item of NAV_ITEMS) {
      expect(item.href).toMatch(/^\/[a-z]+$/);
    }
  });
});
