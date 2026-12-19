# Baseline and implementation phases

Baseline: @velori/ui 0.1.0, TypeScript compiler (unbundled ESM), strict mode,
React 18/19 peers, React 19 development dependencies. Only Button and
useDebounce existed. No repository AGENTS.md, tests, lint or playground.
Button used React 19's ref-as-prop despite allowing React 18. Existing CSS
uses vl-/--vl- naming and is a published side effect. No runtime dependencies.
README contained proposed APIs and unverified compatibility language.

1. Preserve Button/useDebounce, use forwardRef for both peer majors, add
   semantic tokens, scoped themes, explicit entry points and reproducible checks.
2. Native controls and presentation; Radix primitives for overlays/navigation;
   React Aria for searchable combobox. Public APIs compose these maintained primitives.
3. Optional CSS/RAF effects, reduced motion, SSR-visible content.
4. Typed lifecycle hooks, curated Lucide icons, integration examples and docs.
5. Test real packed ESM, declarations, keyboard/a11y, SSR/hydration, tree shaking,
   bundle measurements and browser visuals. Record actual results separately.

No documentation app, publishing, remote branch writes, releases or cross-repo changes.
