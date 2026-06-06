#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { calculateHeadroom } from "./headroom.js";

async function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Usage: headroom <plan.json>");
    process.exitCode = 1;
    return;
  }

  const raw = await readFile(filePath, "utf8");
  const report = calculateHeadroom(JSON.parse(raw));
  printReport(report);
}

function printReport(report) {
  console.log(`Headroom report: ${report.name}`);
  console.log(`Capacity: ${report.capacityHours} h`);
  console.log(`Committed: ${report.committedHours} h`);
  console.log(`Reserve: ${report.reserveHours} h`);
  console.log(`Available headroom: ${report.availableHeadroomHours} h`);
  console.log(`Utilization: ${report.utilizationPercent}%`);
  console.log(`Risk: ${report.risk}`);
  console.log(`Recommendation: ${report.recommendation}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
