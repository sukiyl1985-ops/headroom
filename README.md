# headroom

Headroom is a lightweight capacity and risk calculator for operational teams.
It helps teams understand how much usable capacity remains after scheduled
work, leave, coverage gaps, and reserve requirements are considered.

## What It Solves

Operational teams often know how many people or hours they have, but not how
much safe capacity is left after real-world constraints. Headroom turns a simple
JSON plan into clear numbers:

- utilization percentage
- remaining headroom
- risk level
- practical recommendations

## Common Use Cases

- Security service staffing and patrol coverage planning
- Shift and attendance capacity checks
- Customer support queue staffing
- SRE/on-call capacity review
- Project delivery workload planning
- Facility operations and field-team scheduling

## Install

This project is intentionally dependency-free. It runs with Node.js 18 or newer.

```powershell
npm install
```

## Quick Start

```powershell
npm start -- examples/security-team.json
```

Example output:

```text
Headroom report: Shanghai site security team
Capacity: 1440 h
Committed: 1188 h
Reserve: 180 h
Available headroom: 72 h
Utilization: 82.5%
Risk: warning
Recommendation: Keep overtime and reserve coverage visible. Add backup coverage before accepting new fixed shifts.
```

## Input Format

```json
{
  "name": "Shanghai site security team",
  "capacityHours": 1440,
  "committedHours": 1188,
  "reserveHours": 180,
  "warningThreshold": 0.75,
  "criticalThreshold": 0.9
}
```

## API

```js
import { calculateHeadroom } from "./src/headroom.js";

const report = calculateHeadroom({
  name: "Ops team",
  capacityHours: 100,
  committedHours: 72,
  reserveHours: 10
});
```

## Project Norms

- Keep the core calculation deterministic and dependency-free.
- Validate input before calculating.
- Return structured data from library functions.
- Keep CLI output readable for operators.
- Add examples for every new domain scenario.
- Do not store secrets, employee personal identifiers, or payroll details in examples.

## License

MIT
