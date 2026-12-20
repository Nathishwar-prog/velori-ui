# Validation record

Chromatic themes and UI-only source review, 20 December 2026. No npm publish, tag, release
or documentation-repository modification was performed. The repository refactor
is intended for GitHub main under the existing push authorization.

## Checks and evidence

| Check                                               | Result                                                                                         |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Strict library typecheck                            | Passed                                                                                         |
| Tests and gallery typecheck (`tsconfig.check.json`) | Passed                                                                                         |
| ESLint                                              | Passed                                                                                         |
| Unit and interaction suite                          | 25 passed in 4 files                                                                           |
| Production unbundled ESM build/declarations         | Passed                                                                                         |
| Packed ESM public entry imports and server render   | Passed with React 19.3.1                                                                       |
| Packed declaration resolution                       | Passed with TypeScript 5.9.3, Bundler and NodeNext modes                                       |
| Browser suite                                       | 7 passed with React 19.3.1                                                                     |
| Contrast token calculations                         | 15 base pairs + 400 theme/gradient/effect pairs passed; text >=4.5:1, control boundaries >=3:1 |
| Browser axe scans                                   | Zero violations in gallery at 390px and 1440px, light and dark, after theme transitions settle |
| SSR/hydration                                       | Gallery from installed tarball hydrated without reported recoverable errors or browser errors  |
| Reduced motion / forced colors                      | Browser checks passed, static beam fallback and usable dialog                                  |
| Styles/exports/tarball inventory                    | Published CSS present, entry imports resolve, no source-only runtime imports                   |
| React externalization / tree shaking                | Minimal Button output retains no Radix/React Aria/Lucide code; React and React DOM external    |

Unit coverage includes native button/form behavior and refs; field labels and
errors; controlled/uncontrolled and function-valued state; dialog focus entry,
containment, Escape and return; tabs/menu/combobox keyboard behavior; toast
announcement region; command opener focus; clipboard failure/manual copy; file
validation and single-file drop limits; DataTable sort/filter/page/selection;
hotkeys ignoring editable elements and listener cleanup; reduced-motion preference;
unchanged UI export names; removal of the hooks entry; and one component per file.
Tests for the removed general-purpose hook collection were removed with it.

Browser tests exercise the actual installed tarball. They check hydration,
dialog/menu/combobox keyboard behavior, command and confirmation focus return,
scoped dark popup styling, focus-preserving keyed reorder, narrow/wide overflow,
axe scans including color contrast, reduced motion and forced colors. Screenshots
cover both themes at 390×1000 and 1440×1000, including error, loading, disabled,
focus, and long-tab-label states. The earlier implementation review visually inspected both themes and widths,
including a nested light ComponentPreview within a dark container. The chromatic addition has its own checks and visual review below.

The environment's system Chromium launcher pointed to a missing binary and the
Playwright download endpoint returned 403. A separate temporary
`@sparticuz/chromium` 158.0.1 installation supplied a real browser for the tests. It is
not a package dependency. Set `VELORI_CHROMIUM` to a usable local Chromium path.

## Chromatic collection checks

All five palettes passed axe scans in both light and dark modes, both in the new
studio and across the existing gallery. Tests verify system appearance, theme
isolation, hover movement, disabled buttons remaining still, tab keyboard use,
CSS-motion opt-out, reduced motion, forced colors, touch fallback, and no 390px
horizontal overflow. Packed CSS is compared with repository output.

Visual review covered Glacier dark desktop/mobile, Cherry dark desktop, and Aqua
light desktop. Automated screenshots cover all ten palette/mode combinations.
Not every component state received a separate manual visual review. No new motion
runtime dependency or public hook was added.

## Bundle measurements

Method: esbuild 0.28.2, bundled/minified browser ESM from the **installed tarball**,
React/React DOM and their subpaths external, gzip with Node defaults. A tiny
`console.log(export)` entry keeps the tested export live. Values include its
supporting JavaScript, exclude shared CSS and React, and are not whole-app sizes.

| Consumer entry         | Minified bytes | Gzip bytes |
| ---------------------- | -------------: | ---------: |
| Button from root       |            681 |        428 |
| Button subpath         |            681 |        426 |
| Combobox subpath       |        209,447 |     63,491 |
| One curated Check icon |          3,657 |      1,814 |

The Button subpath gives equivalent output under this tree-shaking bundler, not
an asserted size saving. It offers a direct module boundary for tools that do
less efficient traversal. Combobox is intentionally a separate entry because
its full interaction/internationalization support is materially larger.

The repository's generated `docs/package-validation.json` records the latest
actual tarball compressed/unpacked size, file count and measurement environment.
`docs/react18-validation.json` retains the earlier React 18 packed-consumer result.
These per-run JSON reports are not shipped inside the tarball; they describe the
measured artifact without a self-referential package-size report.

## Compatibility and remaining limits

- This refactor was tested with React 19.3.1 in Node 24.24.0 and Chromium.
  React 18.3.1 was validated before the source reorganization; its historical
  report remains separate. Peer ranges remain 18/19; this does not prove every
  patch release or browser combination.
- ESM only. No CommonJS output. No application-specific Next.js or Vite build was
  run; integration guidance is provided, without claiming that validation.
- Automated accessibility tests are not full screen-reader/WCAG certification.
  VoiceOver/NVDA, Firefox/WebKit, zoom/localization and custom palettes still need
  consumer review. Not every component/state combination has a dedicated test.
- Combobox uses React Aria's unstable portal-container option to preserve scoped
  theme inheritance. Review that API on dependency updates.
- DataTable handles modest in-memory datasets, without virtualization or server
  pagination. Selection keys must be unique; selection persists across filtering.
- FileUpload does not upload. Consumers own transport, server-side validation,
  progress, form serialization and controlled reset behavior.
- ComponentPreview caps width to its parent and is not an iframe viewport.
- AnimatedList removes items immediately; it animates insertion/reorder without
  delaying DOM removal. NumberTicker uses tabular numerals but cannot guarantee
  fixed width for arbitrary formatting/value changes.
- Radix content wrappers inherit scoped tokens without automatic portals. Add a
  matching themed portal when ancestor clipping/transforms require one.
- Palette defaults changed visibly; set an explicit light theme to opt out of
  system dark defaults. Existing component APIs and token names remain. The public hooks entry, including
  useDebounce, has been intentionally removed; see migration guidance.

See maintenance.md for migration/release steps, and docs-sync-proposal.md for the
separate, unimplemented velori-docs automation proposal.
