<div align="center">

# Velori UI

**Build beautifully. Develop effortlessly.**

A lightweight React component library and extensible design system for modern web applications.

[![npm version](https://img.shields.io/npm/v/%40velori%2Fui?style=flat-square&label=npm&color=6366f1)](https://www.npmjs.com/package/@velori/ui)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

[Getting Started](#getting-started) · [Components](#components) · [Hooks](#hooks) · [Theming](#theming) · [Contributing](#contributing)

</div>

---

## About

Velori UI is a developer-focused library built to make creating consistent, customizable React interfaces easier. It combines reusable components, practical hooks and CSS-based design tokens without forcing a particular application architecture or Tailwind configuration on consumers.

Designed for React 19 and TypeScript, Velori uses the `vl-` class prefix and `--vl-` design token prefix to help keep its styles separate from application styles.

## Features

- Reusable React components with typed props.
- Custom hooks for common React patterns.
- CSS custom properties for flexible theming.
- Light and dark theme tokens.
- Keyboard focus styles and reduced-motion support.
- ESM distribution with TypeScript declarations.
- Compatible with modern React and Next.js projects.

Velori is in early development. Additional components, hooks and documentation are planned; check the installed release for its exact public API.

## Getting Started

### Requirements

- React 19 and React DOM 19.
- A modern JavaScript bundler or framework that supports ESM and CSS imports.
- TypeScript is recommended but not required for consuming the JavaScript package.

### Installation

Install `@velori/ui` once a version is available on npm:

```bash
npm install @velori/ui
```

Alternatively:

```bash
pnpm add @velori/ui
# or
yarn add @velori/ui
# or
bun add @velori/ui
```

### Import the stylesheet

Import the stylesheet once in your application entry point. In a Next.js App Router application, this can be your root `app/layout.tsx`.

```tsx
import "@velori/ui/styles.css";
```

### Use your first component

```tsx
import { Button } from "@velori/ui";

export default function App() {
  return (
    <Button variant="primary" size="lg">
      Get started
    </Button>
  );
}
```

## Components

### Button

The Button is designed for common user actions, with variants, sizes, loading states and support for standard native button attributes.

```tsx
import { Button } from "@velori/ui";

export function ButtonExamples() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button variant="primary">Continue</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="outline">Learn more</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="success">Confirm</Button>
      <Button variant="link">Read more</Button>
    </div>
  );
}
```

#### Button API

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `outline`, `ghost`, `danger`, `success`, `link` | `primary` |
| `size` | `xs`, `sm`, `md`, `lg`, `xl`, `icon` | `md` |
| `loading` | `boolean` | `false` |
| `loadingText` | `string` | — |
| `disabled` | `boolean` | `false` |
| `fullWidth` | `boolean` | `false` |
| `rounded` | `boolean` | `false` |
| `leftIcon` | `ReactNode` | — |
| `rightIcon` | `ReactNode` | — |
| `className` | `string` | — |
| `type` | `button`, `submit`, `reset` | `button` |

The table describes the proposed expanded Button implementation. Confirm that the version you installed exports the corresponding props before using them.

### Loading and icon buttons

```tsx
<Button loading loadingText="Saving...">Save</Button>

<Button size="icon" aria-label="Add item">+</Button>
```

## Hooks

### `useDebounce`

Delay updates to a value, useful for search fields and other rapidly changing inputs.

```tsx
"use client";

import { useState } from "react";
import { useDebounce } from "@velori/ui/hooks";

export function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);

  return (
    <div>
      <input
        aria-label="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p>Debounced query: {debouncedQuery}</p>
    </div>
  );
}
```

## Theming

Velori's design tokens can be overridden using ordinary CSS. Add your overrides after the package stylesheet.

```css
:root {
  --vl-primary: #7c3aed;
  --vl-primary-hover: #6d28d9;
  --vl-primary-active: #5b21b6;
  --vl-radius-md: 12px;
}
```

| Token | Purpose |
| --- | --- |
| `--vl-primary` | Primary action color |
| `--vl-secondary` | Secondary action color |
| `--vl-bg` | Surface/background color |
| `--vl-fg` | Foreground text color |
| `--vl-border` | Border color |
| `--vl-radius-md` | Default medium border radius |
| `--vl-transition` | Default interaction transition |

### Dark theme

Use `data-vl-theme="dark"` to apply Velori's dark theme tokens to a subtree or the entire app.

```tsx
<div data-vl-theme="dark" style={{ background: "var(--vl-bg)", color: "var(--vl-fg)" }}>
  <Button variant="secondary">Dark theme</Button>
</div>
```

Velori tokens do not automatically set your application's page background or text color; apply those styles where appropriate.

## Naming Convention

| Category | Pattern | Example |
| --- | --- | --- |
| CSS prefix | `vl-` | `vl-button` |
| Design tokens | `--vl-*` | `--vl-primary` |
| Component variants | `vl-component-variant` | `vl-button-primary` |
| Component sizes | `vl-component-size` | `vl-button-sm` |
| Component parts | `vl-component-part` | `vl-card-header` |
| React components | PascalCase | `Button` |
| Hooks | camelCase with `use` | `useDebounce` |
| Props types | PascalCase + `Props` | `ButtonProps` |

## Development

Clone the repository and install the development dependencies:

```bash
git clone https://github.com/Nathishwar-prog/velori-ui.git
cd velori-ui
npm install
```

Run type checking and build the package:

```bash
npm run typecheck
npm run build
```

Inspect the package contents before a release:

```bash
npm pack --dry-run
```

To test a package locally, run `npm pack`, then install the generated `.tgz` archive from another React project using its actual file path.

## Project Structure

The initial single-package layout is expected to resemble:

```text
velori-ui/
├── src/
│   ├── components/
│   │   └── button/
│   │       ├── Button.tsx
│   │       └── index.ts
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   └── index.ts
│   ├── utils/
│   └── index.ts
├── styles.css
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

## Roadmap

- [ ] Expand the component collection (Input, Card, Badge, Dialog and more).
- [ ] Expand the custom hook collection.
- [ ] Establish component and hook test coverage.
- [ ] Launch the official documentation website and interactive component gallery.
- [ ] Add a component playground and theme builder.
- [ ] Generate component documentation from source and metadata.
- [ ] Automate documentation deployment and controlled npm releases.
- [ ] Explore a component installation CLI.

## Contributing

Contributions, suggestions and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/my-feature`).
3. Make focused, well-documented changes.
4. Run type checking, builds and any relevant tests.
5. Commit your changes (`git commit -m "feat: add my feature"`).
6. Push your branch and open a pull request.

When contributing a component, follow the Velori naming conventions, support accessible interactions, and include examples and tests where possible. Avoid breaking existing public APIs without documenting a migration.

Please report security vulnerabilities privately to the maintainer rather than in a public issue.

## License

Distributed under the [MIT License](./LICENSE).

## Maintainer

Created and maintained by [Nathishwar](https://github.com/Nathishwar-prog).

- [GitHub repository](https://github.com/Nathishwar-prog/velori-ui)
- [npm organization](https://www.npmjs.com/org/velori)
- [npm package](https://www.npmjs.com/package/@velori/ui)

---

<div align="center">

**Velori — Build beautifully. Develop effortlessly.**

If you find Velori useful, consider starring the repository.

</div>
