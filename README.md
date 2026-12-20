# Velori UI

Precision Studio: warm neutral surfaces, charcoal dark mode, restrained violet,
accessible interactions and optional motion. A single React npm package; the
`velori-docs` website remains a separate project.

```sh
npm install @velori/ui react react-dom
```

```tsx
import "@velori/ui/styles.css"; // once, before your overrides
import { Button, Field, Input } from "@velori/ui";

export function Profile() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Field label="Name" description="Shown on your profile">
        <Input name="name" autoComplete="name" required />
      </Field>
      <Button type="submit">Save profile</Button>
    </form>
  );
}
```

No Tailwind, remote font or provider is required for basic components. Importing
JavaScript does not import CSS automatically. Install the generated `.tgz` to test
the repository version before publishing it.

## Chromatic collection

Five opt-in palettes: **Glacier Blue, Cherry Cola, Tropical Aqua, Lavender, Pistachio**.
Glossy buttons, sheen/lift/glow effects, pointer-lit cards, focus halos, and coordinated
navigation/overlay motion. Existing Precision Studio styling stays available.

```tsx
import "@velori/ui/styles.css";
import "@velori/ui/themes.css";
import { ThemeSurface, Button, Card } from "@velori/ui";

<ThemeSurface palette="aqua" theme="dark" motion="expressive">
  <Card effect="lift">
    <Button effect="sheen">Create something great</Button>
  </Card>
</ThemeSurface>;
```

See [theme API and examples](docs/chromatic-themes.md), the
[React Bits design review](docs/react-bits-review.md), and
[interactive showcase source](examples/ThemeShowcase.tsx).
These additions require a release containing this source or a locally packed build.

## Public entry points

| Import                         | Contents                                                       |
| ------------------------------ | -------------------------------------------------------------- |
| `@velori/ui`                   | Actions, forms, display, navigation, overlays and signature UI |
| `@velori/ui/components/button` | Button and its types only                                      |
| `@velori/ui/icons`             | Accessible Icon wrapper and 25 curated Lucide icons            |
| `@velori/ui/combobox`          | Searchable React Aria Combobox                                 |
| `@velori/ui/command-palette`   | Controlled searchable command dialog                           |
| `@velori/ui/data-table`        | Client-side sortable/filterable/paginated/selectable table     |
| `@velori/ui/themes.css`        | Optional chromatic palettes and interaction effects            |
| `@velori/ui/styles.css`        | Shared design tokens and scoped component CSS                  |

Optional entry points keep their code out of a tree-shaken basic component bundle.
Their dependencies are installed with the package; they are not optional npm peer
installs. React and React DOM remain peers, never vendored into Velori output.

## Source organization

Each UI component and compound part has its own file. Props live beside the
component. Category `index.ts` files contain exports only.

| Category                     | Examples                                                             |
| ---------------------------- | -------------------------------------------------------------------- |
| `src/components/actions/`    | `Button.tsx`, `IconButton.tsx`, `CopyButton.tsx`, `AsyncButton.tsx`  |
| `src/components/forms/`      | `Input.tsx`, `Field.tsx`, `Combobox.tsx`, `FileUpload.tsx`           |
| `src/components/display/`    | `Card.tsx`, `Avatar.tsx`, `Table.tsx`, `DataTable.tsx`               |
| `src/components/navigation/` | `Tabs.tsx`, `TabsTrigger.tsx`, `Accordion.tsx`, `Pagination.tsx`     |
| `src/components/overlays/`   | `Dialog.tsx`, `DialogContent.tsx`, `Toast.tsx`, `CommandPalette.tsx` |
| `src/components/signature/`  | `SpotlightCard.tsx`, `Reveal.tsx`, `NumberTicker.tsx`                |
| `src/icons/`                 | `Icon.tsx` and the curated icon export barrel                        |

This package exposes UI only. The `src/hooks` folder and `@velori/ui/hooks` entry
have been removed. Six private helpers in `src/internal/` support component state,
clipboard feedback, reduced motion and keyboard shortcuts; they are not a public
hooks library and cannot be imported through package subpaths. Unused general
hooks (storage, timers, observers, disclosure, scrolling, etc.) were deleted.
See [migration instructions](docs/maintenance.md) before updating an application
that imported the removed hooks entry. No replacement hooks package is assumed.

## Documentation

- [Components, defaults, composition and examples](docs/components.md)
- [Design tokens and themes](docs/theming.md)
- [React, Next.js, Vite and native forms](docs/integration.md)
- [Accessibility and consumer responsibilities](docs/accessibility.md)
- [Contribution, migration and release guidance](docs/maintenance.md)
- [Validation results and limitations](docs/VALIDATION.md)
- [Separate documentation synchronization proposal](docs/docs-sync-proposal.md)
- [Generated public export manifest](public-api.json)
- [Full component gallery source](examples/App.tsx)

## Development

```sh
npm ci
npm run build
npm run typecheck
npm run typecheck:examples
npm run lint
npm test
node scripts/contrast.mjs
npm run validate:package
npm run test:browser
node scripts/serve.mjs
```

`validate:package` packs and installs into an ignored `.consumer` directory,
checks ESM imports/declarations/SSR, measures tree-shaken outputs, and builds a
local gallery from the installed tarball. It does not publish anything.
Browser tests use `/usr/bin/chromium` by default; set `VELORI_CHROMIUM` to another
Chromium executable. See the validation report for the environments actually run.

The package is ESM-only. Peer ranges retain React 18/19; the validation report
separates tested versions from those ranges. Interactive modules preserve their
`"use client"` directives. No Next.js/Vite end-to-end compatibility claim is made
without running those applications.

MIT. Curated icons and dependencies retain their [third-party notices](THIRD_PARTY_NOTICES.md).
