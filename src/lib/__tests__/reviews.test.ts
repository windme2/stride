import { describe, expect, it } from "vitest";
import { products } from "../catalog";
import { distribution } from "../reviews";

const values = (d: Record<number, number>) => [1, 2, 3, 4, 5].map((k) => d[k]);
const sum = (d: Record<number, number>) => values(d).reduce((a, b) => a + b, 0);
const mean = (d: Record<number, number>) => values(d).reduce((a, n, i) => a + n * (i + 1), 0) / sum(d);

describe("distribution", () => {
  it("adds up to the review count for every product", () => {
    for (const p of products) expect(sum(distribution(p.rating, p.reviewCount)), p.slug).toBe(p.reviewCount);
  });

  it("adds up in a case plain rounding gets wrong (4.7 from 103)", () => {
    expect(sum(distribution(4.7, 103))).toBe(103);
  });

  it("averages close to the rating", () => {
    for (const p of products.filter((p) => p.reviewCount >= 50)) {
      expect(Math.abs(mean(distribution(p.rating, p.reviewCount)) - p.rating), p.slug).toBeLessThan(0.05);
    }
  });

  it("never produces negative counts and handles zero reviews", () => {
    expect(values(distribution(0, 0))).toEqual([0, 0, 0, 0, 0]);
    for (const n of values(distribution(4.9, 844))) expect(n).toBeGreaterThanOrEqual(0);
  });

  it("puts more weight on higher stars when the rating is high", () => {
    const d = distribution(4.6, 200);
    expect(d[5]).toBeGreaterThan(d[4]);
    expect(d[4]).toBeGreaterThan(d[1]);
  });
});
