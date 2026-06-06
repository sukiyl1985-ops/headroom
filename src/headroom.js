export function calculateHeadroom(input) {
  const plan = normalizePlan(input);
  const availableAfterReserve = plan.capacityHours - plan.reserveHours;
  const headroomHours = availableAfterReserve - plan.committedHours;
  const utilization = plan.capacityHours === 0 ? 0 : plan.committedHours / plan.capacityHours;
  const risk = classifyRisk(utilization, headroomHours, plan.warningThreshold, plan.criticalThreshold);

  return {
    name: plan.name,
    capacityHours: plan.capacityHours,
    committedHours: plan.committedHours,
    reserveHours: plan.reserveHours,
    availableHeadroomHours: round(headroomHours),
    utilization: round(utilization),
    utilizationPercent: round(utilization * 100),
    risk,
    recommendation: recommendationFor(risk)
  };
}

export function normalizePlan(input) {
  if (!input || typeof input !== "object") {
    throw new TypeError("Plan must be an object.");
  }

  const plan = {
    name: String(input.name || "Unnamed plan"),
    capacityHours: numberField(input, "capacityHours"),
    committedHours: numberField(input, "committedHours"),
    reserveHours: optionalNumberField(input, "reserveHours", 0),
    warningThreshold: optionalNumberField(input, "warningThreshold", 0.75),
    criticalThreshold: optionalNumberField(input, "criticalThreshold", 0.9)
  };

  if (plan.capacityHours <= 0) {
    throw new RangeError("capacityHours must be greater than 0.");
  }
  if (plan.committedHours < 0 || plan.reserveHours < 0) {
    throw new RangeError("committedHours and reserveHours cannot be negative.");
  }
  if (plan.warningThreshold <= 0 || plan.criticalThreshold <= 0) {
    throw new RangeError("thresholds must be greater than 0.");
  }
  if (plan.warningThreshold >= plan.criticalThreshold) {
    throw new RangeError("warningThreshold must be lower than criticalThreshold.");
  }

  return plan;
}

function classifyRisk(utilization, headroomHours, warningThreshold, criticalThreshold) {
  if (headroomHours < 0 || utilization >= criticalThreshold) {
    return "critical";
  }
  if (utilization >= warningThreshold) {
    return "warning";
  }
  return "healthy";
}

function recommendationFor(risk) {
  if (risk === "critical") {
    return "Freeze additional commitments until coverage, overtime, or scope is rebalanced.";
  }
  if (risk === "warning") {
    return "Keep overtime and reserve coverage visible. Add backup coverage before accepting new fixed shifts.";
  }
  return "Capacity is usable. Continue monitoring reserve coverage before adding large commitments.";
}

function numberField(input, field) {
  if (typeof input[field] !== "number" || Number.isNaN(input[field])) {
    throw new TypeError(`${field} must be a number.`);
  }
  return input[field];
}

function optionalNumberField(input, field, fallback) {
  if (input[field] === undefined) {
    return fallback;
  }
  return numberField(input, field);
}

function round(value) {
  return Math.round(value * 100) / 100;
}
