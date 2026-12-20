# Repository scope and organization

The original baseline contained Button and useDebounce. Precision Studio added
components in large category files and a public hook collection. The UI-only
refactor requested on 20 December 2026 changes that organization:

- One component or compound part per .tsx file in six category folders.
- Component props and dedicated types remain with their component.
- Category index files are re-export barrels; cross-component implementation
  imports target individual files to avoid cycles.
- Root UI exports, icons, optional component subpaths and CSS are preserved.
- Public hooks, src/hooks, and unused general hook implementations are removed.
- Only six shared helpers needed by components remain in private src/internal.
- Field context remains beside the forms that share it.
- The generated API manifest now records actual category and source paths.

The repository remains one npm library, with no documentation website,
replacement hooks package or cross-repository changes. See maintenance.md for
the intentional hooks removal and validation results for checks actually run.
