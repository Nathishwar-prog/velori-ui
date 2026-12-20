# Precision Studio themes

Import styles once before your overrides. No global body/reset/font download.
`:root` gets light tokens and follows system dark preference when it has no theme
attribute. `data-vl-theme="light"`, `dark` and `system` can be set on any container;
explicit light resets inherited dark tokens. Components inherit CSS variables.

```tsx
<div
  data-vl-theme="dark"
  style={{ background: "var(--vl-canvas)", color: "var(--vl-fg)" }}
>
  <Button>Dark action</Button>
  <div data-vl-theme="light">
    <Card>Light inset</Card>
  </div>
</div>
```

| Token family                                                                                                | Purpose                                                    |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| --vl-canvas, --vl-bg, --vl-fg                                                                               | Canvas #F7F6F2 / #111214, surface, foreground              |
| --vl-muted, --vl-muted-fg                                                                                   | Subdued surface and readable supporting text               |
| --vl-primary, --vl-primary-hover, --vl-primary-active, --vl-primary-fg                                      | Violet action and states                                   |
| --vl-accent, --vl-accent-fg                                                                                 | Semantic aliases of primary tokens                         |
| --vl-secondary, --vl-secondary-hover, --vl-secondary-fg                                                     | Contrasting neutral actions                                |
| --vl-border, --vl-control-border, --vl-focus                                                                | Decorative dividers, interactive boundaries, focus outline |
| --vl-success, --vl-success-hover, --vl-danger, --vl-danger-hover, --vl-danger-text, --vl-warning, --vl-info | Status accents and foreground-safe error text              |
| --vl-space-1/2/3/4/5/6/8                                                                                    | 4/8/12/16/20/24/32px spacing                               |
| --vl-font, --vl-text-xs/sm/md/lg/xl, --vl-leading                                                           | System stack, 12–20px sizes, 1.5 leading                   |
| --vl-weight-normal/medium/semibold/bold                                                                     | 400/500/600/700                                            |
| --vl-radius-sm/md/lg/xl/full                                                                                | 4/8/12/16px / 9999px                                       |
| --vl-shadow-sm/md/lg                                                                                        | Subtle elevation                                           |
| --vl-z-overlay, --vl-z-toast                                                                                | 1000 / 1100                                                |
| --vl-transition, --vl-transition-slow, --vl-duration, --vl-ease                                             | Interaction and signature motion                           |

```css
/* Loaded after @velori/ui/styles.css */
.my-brand {
  --vl-primary: #6140c9;
  --vl-primary-hover: #5133ad;
  --vl-primary-active: #432791;
  --vl-radius-md: 10px;
}
```

Legacy tokens are preserved. Components consume primary tokens; accent is an alias
for semantic use, not an independent override channel. Consumers changing colors
must recheck contrast in each mode/state. [Measured pairs](contrast.json) and
`node scripts/contrast.mjs` document WCAG relative-luminance checks. Disabled
controls and decorative dividers are not claimed to meet active text/boundary
thresholds. Status text is accompanied by text, never color alone.

Prefer setting initial theme on the server from a cookie. For a stored client-only
preference, render a consistent default and update after hydration, or use your
application's CSP-compatible prepaint theme script. The library does not mutate
html on import. System mode works through CSS before JavaScript.

Reduced motion makes skeleton/spinner/beam static, removes tab/spotlight movement,
and skips JS reveal/ticker/list motion. Forced-colors retains borders, focus
outlines and active states. Logical properties support RTL; pass `dir="rtl"`
to Radix roots when their keyboard direction matters. A themed portal must be
inside the theme scope or have matching tokens applied explicitly.

## Chromatic collection

See [Chromatic themes](chromatic-themes.md) for ThemeSurface, Button.effect,
Card.effect, SpotlightCard.spotlightColor, palette tokens and live examples.
