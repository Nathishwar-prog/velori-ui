# React Bits review and Velori design decisions

Reviewed 20 December 2026 using the official documentation and license.

React Bits presents individually customizable effects, with JavaScript/TypeScript
and CSS/Tailwind variants installed or copied into an application. Velori remains
an npm component package with stable exports and shared semantic tokens.

| Reference                                                         | Observed behavior                           | Velori decision                                                                                 |
| ----------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Spotlight Card](https://reactbits.dev/components/spotlight-card) | Pointer-following surface light             | Extend existing SpotlightCard with palette-aware color; keep its no-per-move React-state design |
| [Star Border](https://reactbits.dev/animations/star-border)       | Light traveling an outline                  | Keep existing optional BorderBeam; avoid continuously animating every control                   |
| [Magnet](https://reactbits.dev/animations/magnet)                 | Elements follow the pointer and settle      | Keep button hit targets predictable; use small CSS lift and press response                      |
| [Introduction](https://reactbits.dev/get-started/introduction)    | Copy-in components, multiple stack variants | Offer optional compiled CSS and typed props; no Tailwind configuration                          |

The [current license](https://raw.githubusercontent.com/DavidHDev/react-bits/main/LICENSE.md)
contains a Commons Clause restriction on redistribution of the components
themselves. No React Bits component source or assets were copied or vendored.
These Velori effects are original CSS/React work built on the existing library;
React Bits is a visual/interaction reference, not a dependency. Existing third-party
primitive and icon notices remain unchanged.

The new collection applies the user's five reference palettes to reusable native
controls. Shared motion is short and interaction-triggered, with focus equivalents,
reduced-motion and forced-color fallbacks. Complex accessibility behavior continues
to come from the existing Radix/React Aria primitives.
