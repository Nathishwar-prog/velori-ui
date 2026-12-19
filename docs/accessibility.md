# Accessibility behavior and responsibilities

Native semantics underpin forms, links, progress, tables and lists. Field connects
one control to label/description/error via stable useId relationships. Radix
provides focus management, Escape behavior, focus containment/return, roving tab
navigation, disabled item skipping and toast announcements. React Aria provides
combobox input/listbox keyboard selection and assistive technology semantics.

Consumer responsibilities:

- Supply meaningful labels, dialog titles/descriptions, icon-button names,
  slider thumb names, progress labels, table captions and error text.
- Use native headings and correct hierarchy inside cards/sections. Keep DOM
  order logical in BentoGrid. Do not add tabIndex to noninteractive cards merely
  for a visual effect.
- Use AlertDialog for destructive confirmation and provide an explicit Cancel.
- Use Tooltip only for supplementary content; it is not an interactive popup.
  Disabled buttons cannot trigger native focus—use an appropriate wrapper if needed.
- Preserve focus styles and verify custom palettes. Do not put focusable content
  inside aria-hidden/hidden containers or nest buttons through composition.
- In portals, preserve theme tokens and accessible relationships. Consumers using
  controlled dialogs without a Trigger must own explicit focus return through
  onCloseAutoFocus. CommandPalette restores the opener through its own integration.
- Announcements should be intentional. NumberTicker exposes the final value as
  static accessible text; animation frames are aria-hidden. AnimatedList is not
  a live region. Native Alert role status can be overridden to alert when urgent.
- Provide server-side file checks; accept/MIME/size checks are client convenience.

Automated axe checks and keyboard tests are regression evidence, not full WCAG
certification. Screen-reader behavior, localization, zoom and custom theme
contrast still need human review. See VALIDATION.md for actual coverage.
