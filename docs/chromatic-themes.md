# Chromatic themes and interaction effects

Five original Velori themes based on the supplied palette references. The existing
Precision Studio appearance is retained when this opt-in stylesheet is omitted.
No new runtime dependency, public hook, font download, or provider is required.

## Install and compose

Use a release containing these additions, or install the locally packed tarball.
This repository change does not publish a new npm version.

```tsx
import "@velori/ui/styles.css";
import "@velori/ui/themes.css"; // after base CSS, before your overrides
import {
  ThemeSurface,
  Button,
  Card,
  Field,
  Input,
  SpotlightCard,
} from "@velori/ui";

export function CreateProject() {
  return (
    <ThemeSurface palette="glacier" theme="dark" motion="expressive">
      <Card effect="lift">
        <form onSubmit={handleSubmit}>
          <Field label="Project name">
            <Input name="project" required />
          </Field>
          <Button type="submit" effect="sheen">
            Create project
          </Button>
        </form>
      </Card>
      <SpotlightCard>
        <h2>Your team, together.</h2>
      </SpotlightCard>
    </ThemeSurface>
  );
}
```

`handleSubmit` is your application callback. Add layout spacing through className
or style. ThemeSurface is a normal ref-forwarding div; it supplies colors, not
application layout. Native form submission, refs and ordinary DOM props remain.

## API

| Component / prop             | Values                                     | Default / behavior                                        |
| ---------------------------- | ------------------------------------------ | --------------------------------------------------------- |
| ThemeSurface.palette         | glacier, cherry, aqua, lavender, pistachio | glacier                                                   |
| ThemeSurface.theme           | light, dark, system                        | system; CSS media query, stable server markup             |
| ThemeSurface.motion          | expressive, subtle, none                   | expressive; controls CSS interaction motion               |
| Button.effect                | sheen, lift, glow, none                    | omitted: base behavior outside a theme, sheen/lift inside |
| Card.effect                  | lift, glow, none                           | omitted: static surface; no automatic movement            |
| SpotlightCard.spotlightColor | CSS color                                  | current accent; optional override                         |
| SpotlightCard.effect         | boolean                                    | existing API, true                                        |

The Button prop also works on IconButton, CopyButton and AsyncButton through
composition. All effect styles live in themes.css. An explicit `effect="none"`
opts a button/card out of the hover treatment while preserving theme colors.
The loading/disabled/aria-busy button states suppress hover movement. Keyboard
users retain a visible focus outline. Decorative cards do not gain a role,
tabIndex or click behavior; put a real link/button inside them for actions.

## Palette system

| Palette       | Six reference swatches, dark to light                |
| ------------- | ---------------------------------------------------- |
| Glacier Blue  | #0A1F44, #0D3E7C, #1579E6, #5BAFF9, #B9DEFF, #EAF6FF |
| Cherry Cola   | #2B010B, #540012, #8F001A, #D4193C, #FF6B7A, #FFE7EA |
| Tropical Aqua | #004D4D, #007E7A, #00B3A6, #34DCC7, #A6F4EA, #E8FFFB |
| Lavender      | #4B2E83, #6C44D9, #9671F6, #BCA6FF, #DDD0FF, #F5F2FF |
| Pistachio     | #1B3B1A, #2E5D2C, #5B8F43, #8FCF6A, #C7E9A5, #F3FBE6 |

Raw swatches are exposed as --vl-palette-1 through --vl-palette-6. Semantic tokens
(--vl-bg, --vl-fg, --vl-primary, --vl-primary-fg, --vl-focus, etc.) choose suitable
roles rather than assuming white text works on every bright swatch. Dark surface
colors are derived from the deepest swatch. Cherry uses coral for dark actions.
Error/success/warning semantics remain independent of the decorative palette.

All existing controls use these semantic variables, including form fields,
checkboxes, radio groups, switches, sliders, OTP, menus, comboboxes, tables,
alerts, progress, tabs, dialogs, drawers and toasts. Interactive styles add focus
halos, selected-tab accents, button sheen/lift/glow, card lighting, and a short
overlay entrance. Content-only elements remain still. Signature animations keep
their existing APIs. A theme does not automatically enable every animation.

Override tokens with a class or inline style. Custom colors need their own
contrast review. Nest ThemeSurface to switch palette or appearance locally.
If you manually portal content outside the wrapper, apply the same ThemeSurface
attributes to the portal container. CSS cannot inherit across separate DOM roots.
The existing ComponentPreview explicit theme boundary retains its own base theme;
wrap its preview in ThemeSurface when a chromatic preview is wanted.

## Motion and accessibility

Hover movement runs only for fine pointers that support hover. No cursor chasing
is applied to buttons, so the click target stays predictable. Spotlight uses CSS
properties instead of React state updates on every pointer event. Reduced-motion
preferences remove decorative CSS movement and the existing JS animation
components independently honor the OS preference. Forced colors remove sheen and
gradients and preserve system borders/focus indicators.

`motion="none"` disables CSS animations/transitions within that scope, including
nested scopes; it does not control consumer animations or the JavaScript animation
timelines of Reveal/AnimatedList/NumberTicker. For those, honor the OS preference
and their documented component controls. `subtle` reduces hover distance to 1px;
`expressive` uses 3px. Neither adds continuous animation to ordinary surfaces.

The build checks semantic foreground pairs and samples primary gradients,
brightest sheen frames and spotlight composites. See theme-contrast.json. Browser
checks complement the calculations; neither proves universal WCAG conformance.

## Playground and maintenance

```sh
npm ci
npm run validate:package
node scripts/serve.mjs
# open http://localhost:4173
```

The gallery renders the installed tarball, with a palette studio above the
existing component examples. Select any palette, light/dark/system appearance,
and motion level. Source: examples/ThemeShowcase.tsx.

styles/palettes.json is the authoritative swatch list. scripts/themes.mjs generates
themes.css and the contrast report, using styles/interactions.css for effects.
Do not edit generated themes.css. Each component remains in its category folder
with its own source file. No public hooks collection has been reintroduced.
