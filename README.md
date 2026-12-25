# Torque Angle Analytics

Summarize a hypothetical fastening dataset by joint, distinguishing torque, angle, combined failures and unknown specifications. Configurable limits are not production recommendations.

An independently written, MIT-licensed portfolio project by [Fares Al-Shubeilat](https://faresnov.com). This repository contains only original code and synthetic examples; no employer or research participant records.

## Quick start

Node.js 20+; no package installation required.

```sh
node demo.mjs
node --test
```

The demo reads the supplied synthetic example. Adapt the exported functions to your own authorized data. This is an educational analysis tool, not a certified inspection, validation or release system.

## Inputs

`specs` maps joint IDs to min/max torque (N·m) and angle (degrees). `measurements` uses unique `id`, `joint`, `torque`, `angle`. Limits are inclusive; unknown joints are not counted as passing. The supplied values are invented and must not be used to set equipment or accept real assemblies.

## License

MIT. Contributions and issue reports welcome.
