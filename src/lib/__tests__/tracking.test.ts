import { describe, expect, it } from "vitest";
import { trackingNumber, trackingState } from "../tracking";

const created = "2026-12-01T10:00:00.000Z";
const at = (s: number) => new Date(created).getTime() + s * 1000;

describe("trackingState", () => {
  it("starts at step 0 with no progress", () => {
    const s = trackingState(created, at(0));
    expect(s.step).toBe(0);
    expect(s.progress).toBe(0);
    expect(s.delivered).toBe(false);
  });

  it("treats a clock behind the order time as just placed", () => {
    expect(trackingState(created, at(-30)).step).toBe(0);
  });

  it("moves through the steps at 20s, 60s, 120s and 180s", () => {
    expect(trackingState(created, at(19)).step).toBe(0);
    expect(trackingState(created, at(20)).step).toBe(1);
    expect(trackingState(created, at(60)).step).toBe(2);
    expect(trackingState(created, at(150)).step).toBe(3);
    expect(trackingState(created, at(180)).step).toBe(4);
  });

  it("interpolates progress inside a step", () => {
    // halfway from step 1 (20s) to step 2 (60s) → 1.5 of 4 steps
    expect(trackingState(created, at(40)).progress).toBeCloseTo(1.5 / 4);
  });

  it("is delivered and full at the end", () => {
    const s = trackingState(created, at(10_000));
    expect(s.delivered).toBe(true);
    expect(s.progress).toBe(1);
  });

  it("lists a timestamp for every step", () => {
    const { stepTimes } = trackingState(created, at(0));
    expect(stepTimes).toHaveLength(5);
    expect(stepTimes[0]).toBe(created);
    expect(stepTimes[4]).toBe("2026-12-01T10:03:00.000Z");
  });
});

describe("trackingNumber", () => {
  it("is stable and formatted TH + 10 digits", () => {
    expect(trackingNumber("ST-1234")).toBe(trackingNumber("ST-1234"));
    expect(trackingNumber("ST-1234")).toMatch(/^TH\d{10}$/);
    expect(trackingNumber("ST-1234")).not.toBe(trackingNumber("ST-1235"));
  });
});
