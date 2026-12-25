# Torque & Angle Analytics

**Explore fastening measurements and specification deviations with transparent analytics.** Uses fictional measurements and limits.

[![Automated release](https://github.com/faresnov/torque-angle-analytics/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/torque-angle-analytics/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/torque-angle-analytics?include_prereleases)](https://github.com/faresnov/torque-angle-analytics/releases)

## Start here

[Product overview and worked example](https://faresnov.com/software/torque-angle-analytics) · [Versioned release v0.2.0](https://github.com/faresnov/torque-angle-analytics/releases/tag/v0.2.0) · [Technical guide](docs/ENGINEERING_GUIDE.md)

**Documented fictional example:** Fictional fixture observations: **20** · Fictional joint groups: **2** · Known-specification outcome classes: **4**.

Within, torque-only, angle-only and both are mutually exclusive. Unknown joint specifications are separate and never treated as a pass. Fixture limits are fabricated.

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

## Versioned release & technical guide

- [Download source releases](https://github.com/faresnov/torque-angle-analytics/releases)
- [Engineering tutorial and input/output reference](docs/ENGINEERING_GUIDE.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)

Current source version: **v0.2.0**.

## Explore related projects

- [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) — Shift-level test and failure analytics
- [Quality Engineering Toolkit](https://github.com/faresnov/quality-engineering-toolkit) — Fault prioritization and action tracking

[All ten software projects and worked examples](https://faresnov.com/engineering#catalog) · [Report an issue](https://github.com/faresnov/torque-angle-analytics/issues) · [Contribution guide](CONTRIBUTING.md). Please use only fictional reproductions when filing issues.

## Faresnov Engineering ecosystem

Part of [Faresnov Engineering](https://faresnov.com/engineering), an independent collection of practical open-source analysis tools. Use [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) for manufacturing test summaries and homogeneous continuous-measurement I-MR analysis; this toolkit focuses on fastening data and supplied limits. Inputs remain separate. See the [software catalog](https://faresnov.com/engineering) for repositories, demos and tutorials.

## Cite this software

Al-Shubeilat, F. (2026). *Torque & Angle Analytics* (v0.2.0) [Computer software]. [Versioned source release](https://github.com/faresnov/torque-angle-analytics/releases/tag/v0.2.0). Use [CITATION.cff](CITATION.cff) and [ORCID 0009-0005-3147-0691](https://orcid.org/0009-0005-3147-0691) to identify the author and exact version. No DOI is asserted for this release.
