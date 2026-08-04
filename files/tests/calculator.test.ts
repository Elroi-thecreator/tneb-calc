import { describe, it, expect } from "vitest";
import { calculateBill } from "../lib/calculator";

describe("Bill calculation", () => {
  it("handles 0 units", () => {
    const r = calculateBill(0);
    expect(r.totalCost).toBe(0);
    expect(r.costPerUnit).toBe(0);
  });

  it("calculates within upto500 profile", () => {
    const r = calculateBill(200);
    expect(r.appliedProfile).toBe("upto500");
    expect(r.totalCost).toBe(0); // all free
  });

  it("calculates 350 units", () => {
    const r = calculateBill(350);
    expect(r.appliedProfile).toBe("upto500");
    // 1-200 free, 201-350 => 150 units * 4.7 = 705
    expect(Math.round(r.totalCost)).toBe(Math.round(150 * 4.7));
  });

  it("switches profile above 500", () => {
    const r = calculateBill(550);
    expect(r.appliedProfile).toBe("above500");
    // check nonzero results
    expect(r.totalCost).toBeGreaterThan(0);
  });

  it("handles very high consumption", () => {
    const r = calculateBill(1200);
    expect(r.appliedProfile).toBe("above500");
    expect(r.totalCost).toBeGreaterThan(0);
  });
});