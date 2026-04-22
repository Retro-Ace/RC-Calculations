# Architecture

## Principles

- Keep route files thin.
- Keep formula logic pure and package-scoped.
- Keep authored content outside UI code.
- Keep legacy source material auditable until verified.

## Package boundaries

- `apps/web`: rendering, navigation, presentation
- `packages/formulas`: math and validation
- `packages/datasets`: tables, defaults, diagrams, known values
- `packages/content`: page copy, glossary, FAQs, warnings

