# Maintenance, migration and releases

## Migration from 0.1.0 baseline

No existing Button props or useDebounce imports were removed. Button now uses
forwardRef to match the declared React 18/19 peers; ref-as-prop callers in React
19 still work. Button preserves explicitly supplied aria-busy when not loading.
The default palette changes to Precision Studio; legacy --vl-* tokens remain.
Explicit light/system themes can now reset an inherited dark scope. Root styling
follows system dark mode when no root data-vl-theme attribute is specified. Set
`data-vl-theme="light"` to preserve an always-light root. Compare application
screens before release because palette changes are visible even without API breaks.

Development TypeScript is pinned to 5.9.x because the selected lint tooling did
not support the repository's former TypeScript 7 range. This is a build-tool
change, not a consumer runtime dependency. The emitted declaration format is
ordinary TypeScript; tested resolution is listed in validation results.

## Conventions

Keep this a single npm library. No documentation website or monorepo conversion.
Use vl-/--vl- names, semantic HTML, native form props, stable accessible IDs and
small explicit export lists. Keep browser access inside effects/events. Maintain
use client directives. Prefer a maintained primitive for complex focus/navigation.
Add meaningful behavior tests and a realistic example. Do not export unfinished
placeholders. Optional heavy features get explicit subpaths and measurement.

`npm run build` cleans dist, emits unbundled ESM/declarations and generates
public-api.json from TypeScript's actual module export symbols. Do not edit that
manifest manually. Generated data is an export inventory, not automatically
accurate behavioral documentation. Update prose and examples together with code.

## Release checklist

Run typecheck, lint, unit/interaction tests, contrast checks, build, packed consumer
validation and browser tests. Review tarball inventory and peer ranges. Run actual
consumer framework builds before making framework compatibility promises. Review
third-party updates and include their licenses. Test release candidates locally.
Update CHANGELOG/version only for a planned release and obtain explicit publishing
authorization; this work does not publish, push commits, tag or create releases.
