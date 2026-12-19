# Integration

## React / Vite

Import `@velori/ui/styles.css` in `src/main.tsx`, then import components normally.
No Tailwind config, scanning, provider or remote font is needed. App CSS comes
after library CSS for straightforward overrides. ESM-aware bundlers can remove
unused JavaScript; shared CSS is distributed as one file.

## Next.js App Router

Put the stylesheet import in `app/layout.tsx`. Use a client module for state,
event handlers, hooks and compound interactive composition:

```tsx
"use client";
import { useState } from "react";
import { Button } from "@velori/ui";
export function Counter() {
  const [count, setCount] = useState(0);
  return <Button onClick={() => setCount(count + 1)}>{count} clicks</Button>;
}
```

Built interactive modules preserve their `use client` directive. Root reexports
are ESM; do not strip directives in your own rebundling pipeline. Do not pass
callbacks from a server component across a client boundary. A real Next.js or
Vite app build is separate from the generic packed-consumer/SSR tests; consult
VALIDATION.md for what was actually executed.

## Forms and TypeScript

Input, Textarea, Select, Checkbox and OTPInput are native controls, support refs
and accept typical form-library register props. Field provides IDs and error
associations. Radix controls use value/checked callbacks and hidden form inputs;
use your form library's controller adapter when necessary. FileUpload's selected
list is consumer-owned state, not native FileList submission; build your FormData.
SearchInput clear uses onValueChange, so use that callback for controlled form state.

```tsx
import { Field, Input } from "@velori/ui";
import type { ButtonProps } from "@velori/ui";
const variant: ButtonProps["variant"] = "outline";
```

Declarations are emitted alongside ESM and validated with Bundler and NodeNext
resolution. There is no CommonJS export or UMD build.

## Icons

```tsx
import { IconButton } from '@velori/ui';
import { Icon, Plus, Info } from '@velori/ui/icons';
<IconButton aria-label="Add project"><Icon icon={Plus} /></IconButton>
<Icon icon={Info} label="Information" />
```

Icon defaults to size=20, strokeWidth=1.75, currentColor and 24×24 viewBox. Without
label it is decorative/aria-hidden; with label it exposes an img role. Curated
named Lucide exports are also available directly. When used directly, supply
appropriate aria-hidden or aria-label according to meaning. No dynamic registry
or entire catalog is exported. Full ISC/MIT notices are included.
