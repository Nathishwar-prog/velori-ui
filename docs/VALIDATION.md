# Validation record

Local implementation review, 19 December 2026. No npm publish, Git push, tag,
release or documentation-repository modification was performed.

## Checks and evidence

| Check                                               | Result                                                                                         |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Strict library typecheck                            | Passed                                                                                         |
| Tests and gallery typecheck (`tsconfig.check.json`) | Passed                                                                                         |
| ESLint                                              | Passed                                                                                         |
| Unit and interaction suite                          | 28 passed                                                                                      |
| Production unbundled ESM build/declarations         | Passed                                                                                         |
| Packed ESM public entry imports and server render   | Passed with React 18.3.1 and 19.3.1                                                            |
| Packed declaration resolution                       | Passed with TypeScript 5.9.3, Bundler and NodeNext modes                                       |
| Browser suite                                       | 3 passed each with React 18.3.1 and React 19.3.1                                               |
| Contrast token calculations                         | 15 pairs passed; normal text >=4.5:1, active control boundaries >=3:1                          |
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
timer cancellation/latest callbacks; storage malformed data, failures, key changes,
same-document and cross-tab events; multiple-ref outside clicks; observer cleanup;
scroll-lock overlap; hotkeys ignoring editable elements; reduced-motion preference.

Browser tests exercise the actual installed tarball. They check hydration,
dialog/menu/combobox keyboard behavior, command and confirmation focus return,
scoped dark popup styling, focus-preserving keyed reorder, narrow/wide overflow,
axe scans including color contrast, reduced motion and forced colors. Screenshots
cover both themes at 390×1000 and 1440×1000, including error, loading, disabled,
focus, and long-tab-label states. Both light/dark modes at both widths were visually reviewed. A focused
ComponentPreview screenshot also confirmed the nested light surface and button
inside a dark container.

The environment's system Chromium launcher pointed to a missing binary and the
Playwright download endpoint returned 403. A separate temporary
`@sparticuz/chromium` 158.0.1 installation supplied a real browser for the tests. It is
not a package dependency. Set `VELORI_CHROMIUM` to a usable local Chromium path.

## Bundle measurements

Method: esbuild 0.28.2, bundled/minified browser ESM from the **installed tarball**,
React/React DOM and their subpaths external, gzip with Node defaults. A tiny
`console.log(export)` entry keeps the tested export live. Values include its
supporting JavaScript, exclude shared CSS and React, and are not whole-app sizes.

| Consumer entry         | Minified bytes | Gzip bytes |
| ---------------------- | -------------: | ---------: |
| Button from root       |            653 |        412 |
| Button subpath         |            653 |        409 |
| Combobox subpath       |        209,447 |     63,489 |
| One curated Check icon |          3,972 |      1,938 |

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

- Tested React 18.3.1 and 19.3.1 in Node 24.24.0 and Chromium. Peer ranges remain
  18/19; this does not prove every patch release or browser combination.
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
  system dark defaults. Existing Button/useDebounce APIs and token names remain.

See maintenance.md for migration/release steps, and docs-sync-proposal.md for the
separate, unimplemented velori-docs automation proposal.
