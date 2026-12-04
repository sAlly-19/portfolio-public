import { describe, expect, it } from "vitest";
import { resolveMotionPreference } from "./preference";

describe("resolveMotionPreference", () => {
  it("honors an explicit on preference even when the system asks to reduce", () => {
    expect(resolveMotionPreference("on", true)).toBe(true);
  });

  it("honors an explicit off preference even when the system allows motion", () => {
    expect(resolveMotionPreference("off", false)).toBe(false);
  });

  it("follows the system reduce preference when nothing is stored", () => {
    expect(resolveMotionPreference(null, true)).toBe(false);
  });

  it("enables motion when nothing is stored and the system allows it", () => {
    expect(resolveMotionPreference(null, false)).toBe(true);
  });

  it("falls back to the system preference for invalid stored values", () => {
    expect(resolveMotionPreference("maybe", true)).toBe(false);
    expect(resolveMotionPreference("maybe", false)).toBe(true);
  });
});
