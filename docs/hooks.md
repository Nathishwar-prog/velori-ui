# Hooks

Import from `@velori/ui/hooks`. All hooks are client modules; no browser access
occurs at module evaluation. Effects clean up on changes and unmount. Types are
in emitted declarations. The original `useDebounce(value, delay=500)` is preserved.

| Hook                    | Signature / contract                                                                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| useControllableState    | `({value?,defaultValue,onChange?}) => [value,setValue]`; undefined means uncontrolled; setter accepts functional updates; stable setter; no mount callback |
| useToggle               | `(initial=false) => [value,toggle,setValue]`; stable toggle                                                                                                |
| useDisclosure           | `(initial=false) => {isOpen,open,close,toggle,setOpen}`                                                                                                    |
| usePrevious             | `(value) => previousCommittedValue`; initially undefined                                                                                                   |
| useDebounceValue        | Alias of useDebounce; trailing value update; delay change cancels old timer                                                                                |
| useDebouncedCallback    | `(callback,delay=300) => callbackWithCancelAndFlush`; trailing only; identity stable until delay changes                                                   |
| useThrottledCallback    | `(callback,delay=100) => callbackWithCancelAndFlush`; leading + latest trailing; cancel/flush reset window                                                 |
| useInterval             | `(callback,delay: number                                                                                                                                   | null)`; null pauses; callback changes do not reset interval                       |
| useTimeout              | `(callback,delay: number                                                                                                                                   | null)`; null cancels; delay change restarts; callback changes update pending work |
| useMediaQuery           | `(query,defaultValue=false) => boolean`; SSR/default hydration snapshot then live matchMedia subscription                                                  |
| useReducedMotion        | `() => boolean`; SSR conservatively true; client reads preference                                                                                          |
| useLocalStorage         | `(key,initial,options?) => [value,setValue,{remove,hydrated,error}]`                                                                                       |
| useSessionStorage       | Same API, sessionStorage scope                                                                                                                             |
| useClipboard            | `(resetAfter=2000) => {copy,status,error}`; copy resolves boolean; status idle/success/error; timer and late results guarded                               |
| useEventListener        | `(type,callback,target?,options?)`; typed WindowEventMap; undefined target resolves window after mount; null disables                                      |
| useOnClickOutside       | `(refOrRefs,callback,enabled=true)`; capture pointerdown, composedPath and containment; include portal roots in refs                                       |
| useIntersectionObserver | `(options?) => {ref,entry}`; callback ref; reconnects on root/margin/threshold changes; unsupported API yields undefined                                   |
| useResizeObserver       | `() => {ref,entry}`; callback ref; reconnects when element changes; unsupported API yields undefined                                                       |
| useOnlineStatus         | `() => boolean`; server true; browser online/offline signals (not a server health check)                                                                   |
| usePageVisibility       | `() => boolean`; server true; client visibilitychange                                                                                                      |
| useHotkeys              | `(stringOrArray,callback,{enabled=true,allowInInput=false,preventDefault=true}?)`; mod/ctrl/meta/shift/alt + KeyboardEvent.key                             |
| useFocusReturn          | `(active,targetRef?)`; restores connected target or previous focus on deactivate/unmount; no focus trap                                                    |
| useScrollLock           | `(locked=true)`; reference-counted body overflow lock, scrollbar compensation, restores original inline styles                                             |

```tsx
const [query, setQuery] = useState("");
const debounced = useDebounceValue(query, 250);
const { isOpen, open, close } = useDisclosure();
const saveLater = useDebouncedCallback(
  (value: string) => saveDraft(value),
  800,
);
// saveLater.cancel() cancels; saveLater.flush() runs latest pending args.
```

Do not change controlled/uncontrolled mode during a component mount. Functional
updates in controlled mode derive from the latest committed prop; the parent owns
batching. Debounced/throttled callbacks return void; they do not proxy async results.
Callback functions update after commit; they are not render-phase event handlers.
Timers run only in effects or consumer invocation, never during SSR.

## Storage

JSON.parse/stringify are defaults. `serialize`, `deserialize`, `onError` are
customizable; supply runtime validation in deserialize for domain schemas.
The initial value is captured once per mount. It renders on server and first client
render, then storage is read after mount and key changes. Do not put storage-derived
values into server markup or assume they are loaded before `hydrated` becomes true.
Unavailable storage, malformed JSON, quota/security errors are caught and exposed.
Writes still update in-memory state when persistence fails. Failed reads restore
the initial fallback. remove restores the fallback and removes the persisted key.

```tsx
const [draft, setDraft, { hydrated, error, remove }] = useLocalStorage(
  "draft",
  "",
);
return (
  <Input
    aria-label="Draft"
    value={draft}
    onChange={(e) => setDraft(e.target.value)}
  />
);
```

Native storage events synchronize other same-origin tabs for localStorage. A
Velori custom event synchronizes hook instances in this document. sessionStorage
follows browser session/tab scoping; it does not synchronize unrelated tabs.
Direct same-document writes outside these hooks do not emit the Velori event.
Changing serializers does not migrate stored data; use versioned keys and explicit
migration. Do not store secrets in browser storage.

## Boundaries

Hotkeys ignore composing text and input/textarea/select/contenteditable by default.
Outside-click supports multiple refs but does not traverse cross-origin frames.
Scroll lock coordination covers this package instance's consumers, not other
independent modal libraries or duplicate package installations. Use the dialog
primitive's own scroll/focus behavior for dialogs; do not stack this hook on them.
