import { describe, expect, it } from "vitest";
import { friendlyFirestoreError } from "./errors";

describe("friendlyFirestoreError", () => {
  it("explains permission failures", () => {
    expect(
      friendlyFirestoreError({ code: "firestore/permission-denied" }),
    ).toContain("recusado");
  });

  it("explains network failures", () => {
    expect(
      friendlyFirestoreError({ code: "firestore/unavailable" }),
    ).toContain("ligação");
  });

  it("falls back to a generic retry message", () => {
    expect(friendlyFirestoreError(new Error("boom"))).toContain(
      "Tenta novamente",
    );
  });
});
