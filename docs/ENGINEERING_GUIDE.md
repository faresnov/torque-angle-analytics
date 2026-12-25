# Torque & Angle Analytics: engineering guide

Joint-level fastening measurement summaries including dispersion and explicit per-measurement classification.

## 1. Generate a fictional acceptance-style summary

Node.js 20+.

```sh
node demo.mjs examples/sample.json > summary.json
node --test
```

DEMO-J1 and DEMO-J2 use fabricated limits and readings. The supplied fixture has 20 observations. Review the `groups` for summary and `measurements` for each classification. Do not apply these limits to real fastening systems.

## 2. Input schema

specs maps joint IDs to finite inclusive torqueMin, torqueMax (N·m) and angleMin, angleMax (degrees). measurements contains id (unique), joint, torque, angle (finite numbers). Unknown specifications are listed separately and not counted as passing. Duplicate IDs and invalid values are rejected.

## 3. Interpret output

within, torqueOnly, angleOnly and both are mutually exclusive counts. Torque and angle mean, sample SD (n−1), min and max describe authorized input only. Sample SD is null when n<2. Each measurement includes classification and the signed nearest limit deviation (0 within, negative below, positive above); unknown joint has null deviations. This is descriptive, not capability certification, gauge validation or safety approval. Do not infer Cpk without an appropriate process model and measurement system evaluation.

## Contribution and privacy

Use only authorized input. Keep real personal, employer and participant records out of issues, pull requests and sample datasets. Reproduce bugs using invented data, include the release version and exact command, and verify changes with the supplied tests. This tool is not certified to make product-release, safety or financial decisions.
