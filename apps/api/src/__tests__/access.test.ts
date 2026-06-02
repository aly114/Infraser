import { describe, it, expect } from "vitest";
import { isLocked } from "../access";

describe("isLocked", () => {
  it("locks premium content for non-subscribers", () => {
    expect(isLocked("premium", false)).toBe(true);
  });

  it("unlocks premium content for subscribers", () => {
    expect(isLocked("premium", true)).toBe(false);
  });

  it("never locks free content", () => {
    expect(isLocked("free", false)).toBe(false);
    expect(isLocked("free", true)).toBe(false);
  });
});
