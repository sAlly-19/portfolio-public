import { describe, expect, it } from "vitest";
import { redactText } from "./logger";

describe("public logger privacy", () => {
  it("redacts emails", () => {
    expect(redactText("owner: someone@example.com")).toBe("owner: [EMAIL]");
  });

  it("redacts bearer tokens", () => {
    expect(redactText("Bearer abc123")).toContain("[REDACTED]");
  });
});
