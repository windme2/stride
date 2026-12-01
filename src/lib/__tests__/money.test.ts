import { describe, expect, it } from "vitest";
import { formatMoney, priceIn, roundMoney, USD_RATE } from "../money";

describe("priceIn", () => {
  it("keeps baht as stored", () => {
    expect(priceIn(4990, "THB")).toBe(4990);
  });

  it("converts to whole US dollars at the fixed rate", () => {
    expect(priceIn(3500, "USD")).toBe(100);
    expect(priceIn(4990, "USD")).toBe(Math.round(4990 / USD_RATE)); // 142.57 → 143
    expect(Number.isInteger(priceIn(2290, "USD"))).toBe(true);
  });
});

describe("formatMoney", () => {
  it("shows baht without decimals", () => {
    expect(formatMoney(4990, "THB")).toBe("฿4,990");
  });

  it("drops cents on whole dollars and keeps them otherwise", () => {
    expect(formatMoney(143, "USD")).toBe("$143");
    expect(formatMoney(128.7, "USD")).toBe("$128.70");
  });
});

describe("roundMoney", () => {
  it("rounds baht to whole units and dollars to cents", () => {
    expect(roundMoney(449.5, "THB")).toBe(450);
    expect(roundMoney(14.305, "USD")).toBe(14.31);
  });
});
