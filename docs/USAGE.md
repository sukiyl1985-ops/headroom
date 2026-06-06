# Usage Guide

Use `headroom` when a team needs a fast capacity check before accepting more
work or changing a schedule.

## Scenario Pattern

1. Define total usable capacity in hours.
2. Define already committed work in hours.
3. Define reserve hours that should not be consumed.
4. Run the calculator.
5. Treat `warning` and `critical` outputs as management signals.

## Recommended Thresholds

- `healthy`: utilization below 75%
- `warning`: utilization from 75% to below 90%
- `critical`: utilization at or above 90%, or negative reserve-adjusted headroom

Teams can override these thresholds in the JSON input.

## Operating Rules

- Keep employee names and private identifiers out of public example data.
- Prefer team-level capacity inputs over individual attendance records.
- Review the risk result before adding fixed shifts, overtime, or new service commitments.
- Keep the JSON input under version control only when it contains non-sensitive planning data.
