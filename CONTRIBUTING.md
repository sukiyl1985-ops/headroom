# Contributing

Contributions should keep `headroom` simple, deterministic, and useful for
operators.

## Development

```powershell
npm test
node src/cli.js examples/security-team.json
```

## Pull Request Rules

- Explain the operational problem being solved.
- Add or update tests for calculation changes.
- Add an example when introducing a new scenario.
- Avoid dependencies unless they remove meaningful complexity.
- Do not include real employee, customer, payroll, or security-site private data.
