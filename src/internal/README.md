# Private UI implementation helpers

These files are only dependencies of UI components. They are not exported by
@velori/ui and have no supported public package subpath.

- useControllableState: SearchInput, FileUpload, DataTable state contracts.
- useClipboard: CopyButton and its feedback/cleanup.
- useMediaQuery + useReducedMotion: signature components respect motion preferences.
- useLatestCallback + useHotkeys: CommandPalette keyboard shortcut lifecycle.

Do not grow this directory into a general hooks collection. Public reusable
hooks belong in a separately maintained module. Component-specific context lives
beside the related components (for example forms/field-context.ts).
