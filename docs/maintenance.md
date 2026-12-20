# Maintenance, migration and releases

## Chromatic addition

No component was renamed or removed. Import themes.css after styles.css and use
ThemeSurface to opt in. Button.effect and Card.effect are additive. Existing
SpotlightCard now derives its default highlight from the current primary token.
The repository version is unchanged; no npm publish is part of this work.

## UI-only refactor: breaking hooks removal

Component names, props, styles, and documented public component import paths are
preserved. Implementations moved into category folders, with one component or
compound part per file. Types live beside their owning component; category index
files only re-export names. Use the package exports instead of importing `dist`
or former source files such as `components/core.tsx`.

`@velori/ui/hooks` is intentionally removed, including `useDebounce` and all other
public hooks. `src/hooks/`, hook documentation, and tests for deleted general
hooks are removed. The build cleans dist so stale hook output cannot ship.

Before upgrading an application that used this entry:

1. Find imports from `@velori/ui/hooks`.
2. Move those hooks to your own application or separately maintained hooks module.
   The previous implementation remains in this repository's Git history.
3. Update the imports to that module and rerun the application's tests.
4. Do not import `src/internal` or `dist/internal` as a replacement API. Internal
   helpers are private, unsupported implementation details and blocked by package
   exports.

No external hooks package has been created or added as a dependency. The maintainer
must choose an appropriate breaking-change version before publishing; this
refactor does not publish or automatically bump the package version.

## Earlier Precision Studio changes

Button props were preserved. Button uses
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
small explicit export lists. Put each new UI component in its own file within the
matching category folder, alongside its props. Import implementation dependencies
directly from component files to avoid barrel cycles. Add only re-exports to category
index files. Do not add a public hooks collection here. Keep browser access inside effects/events. Maintain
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
authorization. Source commits do not publish npm versions, tags or releases.
