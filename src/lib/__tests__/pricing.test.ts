import { describe, expect, it } from "vitest";
import { computeTotals, findPromo, shippingRates } from "../pricing";

describe("findPromo", () => {
  it("matches codes case-insensitively and ignores spaces", () => {
    expect(findPromo(" welcome10 ")?.percentOff).toBe(0.1);
    expect(findPromo("FREESHIP")?.freeShipping).toBe(true);
  });

  it("returns nothing for empty or unknown codes", () => {
    expect(findPromo(null)).toBeUndefined();
    expect(findPromo("")).toBeUndefined();
    expect(findPromo("NOPE")).toBeUndefined();
  });
});

describe("computeTotals", () => {
  it("charges standard shipping below the free threshold", () => {
    const t = computeTotals(2000, null, "THB");
    expect(t.shipping).toBe(shippingRates.THB.standard);
    expect(t.total).toBe(2060);
    expect(t.toFreeShipping).toBe(1500);
  });

  it("ships standard free once the threshold is reached", () => {
    const t = computeTotals(3500, null, "THB");
    expect(t.shipping).toBe(0);
    expect(t.toFreeShipping).toBe(0);
  });

  it("always charges for express, even above the threshold", () => {
    expect(computeTotals(5000, null, "THB", "express").shipping).toBe(150);
  });

  it("checks the threshold after the discount", () => {
    // 3,600 − 10% = 3,240, which is under 3,500 again
    const t = computeTotals(3600, "WELCOME10", "THB");
    expect(t.discount).toBe(360);
    expect(t.shipping).toBe(60);
    expect(t.total).toBe(3300);
  });

  it("rounds a dollar discount to cents", () => {
    const t = computeTotals(99, "WELCOME10", "USD");
    expect(t.discount).toBe(9.9);
    expect(t.shipping).toBe(6); // $89.10 is under the $100 threshold
    expect(t.total).toBe(95.1);
  });

  it("FREESHIP removes shipping, express included", () => {
    expect(computeTotals(500, "FREESHIP", "THB", "express").shipping).toBe(0);
  });

  it("charges nothing for an empty bag", () => {
    const t = computeTotals(0, null, "USD", "express");
    expect(t.shipping).toBe(0);
    expect(t.total).toBe(0);
  });
});
