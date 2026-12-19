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
JavaScript does not import CSS automatically. These changes are local source work;
install the generated `.tgz` to try this implementation before a release exists.

## Public entry points

| Import                         | Contents                                                    |
| ------------------------------ | ----------------------------------------------------------- |
| `@velori/ui`                   | Core, product, overlay, navigation and signature components |
| `@velori/ui/components/button` | Button and its types only                                   |
| `@velori/ui/hooks`             | State, timing, storage, browser and interaction hooks       |
| `@velori/ui/icons`             | Accessible Icon wrapper and 25 curated Lucide icons         |
| `@velori/ui/combobox`          | Searchable React Aria Combobox                              |
| `@velori/ui/command-palette`   | Controlled searchable command dialog                        |
| `@velori/ui/data-table`        | Client-side sortable/filterable/paginated/selectable table  |
| `@velori/ui/styles.css`        | Shared design tokens and scoped component CSS               |

Optional entry points keep their code out of a tree-shaken basic component bundle.
Their dependencies are installed with the package; they are not optional npm peer
installs. React and React DOM remain peers, never vendored into Velori output.

## Documentation

- [Components, defaults, composition and examples](docs/components.md)
- [Hooks and lifecycle contracts](docs/hooks.md)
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
npm run typecheck
npm run lint
npm test
npm run build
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
