# RC Calculations Repo

Applies only to the repo rooted at `/Users/anthonylarosa/CODEX/RC Calculations`.

- Preserve the current separation of concerns: thin app routes, formula logic in formulas/modules, canonical data in datasets, authored copy in content.
- Do not move business logic into route files or UI wrappers.
- Keep calculator behavior verifiable and fixture-driven. Prefer precise changes that preserve formula parity and validation coverage.
- Treat `legacy/` as reference material, not as a casual edit target.
- Avoid unrelated scaffold rewrites or package reshuffles unless explicitly requested.
