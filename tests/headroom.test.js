import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateHeadroom } from "../src/headroom.js";

describe("calculateHeadroom", () => {
  it("returns healthy capacity when utilization is low", () => {
    const report = calculateHeadroom({
      name: "Ops",
      capacityHours: 100,
      committedHours: 50,
      reserveHours: 10
    });

    assert.equal(report.availableHeadroomHours, 40);
    assert.equal(report.utilizationPercent, 50);
    assert.equal(report.risk, "healthy");
  });

  it("marks capacity as critical when reserve-adjusted headroom is negative", () => {
    const report = calculateHeadroom({
      name: "Ops",
      capacityHours: 100,
      committedHours: 95,
      reserveHours: 10
    });

    assert.equal(report.availableHeadroomHours, -5);
    assert.equal(report.risk, "critical");
  });
});
