# Components

The implementation inventory is generated from source exports in
[public-api.json](../public-api.json). All entries described here are implemented;
no placeholder components are exported. TypeScript declarations in the tarball
are the authoritative complete prop reference, including inherited DOM/primitive
props. [Gallery source](../examples/App.tsx) provides real composition examples
for each component family, and is compiled from the packed package during validation.

## Finding a component

Look under `src/components/<category>/<ComponentName>.tsx`. The categories are
`actions`, `forms`, `display`, `navigation`, `overlays`, and `signature`.
For example, Input is in `forms/Input.tsx`, DialogContent in
`overlays/DialogContent.tsx`, and NumberTicker in `signature/NumberTicker.tsx`.
Compound parts each have their own file. Public package imports stay the same;
these folders describe repository organization, not additional npm subpaths.

## Shared conventions

Native wrappers accept ordinary DOM attributes, `className`, and useful DOM refs.
Button keeps every original variant/size/loading/icon/fullWidth/rounded prop.
Button defaults to `type="button"`; explicitly choose `type="submit"` in forms.
`disabled` and `loading` prevent Button actions. IconButton requires `aria-label`.
Link is a native anchor, supports routing composition by styling your own anchor,
and adds `noopener noreferrer` for a blank target unless you provide `rel`.
ButtonGroup is a labelled `role="group"`, not a toolbar with arrow navigation.

## Forms

| Component                   | API and defaults                                                                                                                       | Usage                                                                                                                           |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Input                       | Native input; no forced type                                                                                                           | `<Input name="email" type="email" required />`                                                                                  |
| Textarea                    | Native textarea, `rows=4`                                                                                                              | `<Textarea name="bio" />`                                                                                                       |
| Label                       | Native label; reads Field context                                                                                                      | `<Label htmlFor="email">Email</Label>`                                                                                          |
| Field                       | `label` required; `description`, `error`, `controlId`                                                                                  | `<Field label="Email" error="Required"><Input /></Field>`                                                                       |
| Checkbox                    | Native checkbox; checked/defaultChecked/onChange                                                                                       | `<label><Checkbox name="terms" required /> Accept</label>`                                                                      |
| RadioGroup / RadioGroupItem | Radix value/defaultValue/onValueChange, name, required; arrow keys                                                                     | `<RadioGroup name="plan" defaultValue="free" aria-label="Plan"><label><RadioGroupItem value="free" />Free</label></RadioGroup>` |
| Switch                      | Radix checked/defaultChecked/onCheckedChange, name                                                                                     | `<label><Switch name="alerts" />Alerts</label>`                                                                                 |
| Select                      | Native select, native options and form semantics                                                                                       | `<Select name="role"><option>Developer</option></Select>`                                                                       |
| Combobox                    | Separate entry; `label`, `options: {id,label,disabled?}[]`; selectedKey/defaultSelectedKey/onSelectionChange; inputValue/onInputChange | `<Combobox label="City" name="city" options={[{id:'salem',label:'Salem'}]} />`                                                  |
| Slider                      | Radix array values, defaults 0–100; required `thumbLabels` for each value                                                              | `<Slider name="volume" defaultValue={[40]} thumbLabels={['Volume']} />`                                                         |
| OTPInput                    | One native text field; `length=6`, numeric input hint, numeric pattern, OTP autocomplete                                               | `<OTPInput aria-label="Code" name="code" required />`                                                                           |

Field wraps **one** control. When assigning a custom input ID, also supply
`controlId` to Field. Explicit `aria-describedby` is merged with Field IDs.
Use native fieldset/legend for groups. OTP uses a single field intentionally:
pasting, selection, autofill, leading zeroes and form submission stay native.
Pattern validation runs with normal browser form validation; input is not silently
rewritten or truncated outside the native maxLength behavior.

Combobox submits the selected ID. Its input text and selected key are separate
state channels. Supply `isDisabled`, `isRequired`, `isInvalid` and `error` using
React Aria naming. The popup portals into its own themed root; that currently
uses React Aria's explicitly unstable portal-container option. Review on upgrades.

## Presentation and layout

| Components                                                                  | API and behavior                                                      | Example                                                                |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Card                                                                        | Styled div, no implicit action or heading                             | `<Card><h2>Project</h2><p>Details</p></Card>`                          |
| Badge                                                                       | `tone=neutral`, success/warning/danger/info; include textual meaning  | `<Badge tone="success">Published</Badge>`                              |
| Avatar / AvatarGroup                                                        | `alt`, `fallback` required, optional `src`; group is a div            | `<Avatar alt="Nathish" fallback="N" />`                                |
| Separator                                                                   | Native hr; decorative use `role="presentation"`                       | `<Separator />`                                                        |
| Skeleton                                                                    | Hidden from accessibility tree; consumer labels loading region        | `<Skeleton style={{height:32}} />`                                     |
| Spinner                                                                     | `label='Loading'`; role status                                        | `<Spinner label="Saving profile" />`                                   |
| EmptyState                                                                  | `title`, optional `description`, children actions                     | `<EmptyState title="No projects"><Button>Create</Button></EmptyState>` |
| Alert                                                                       | `tone=info`; role status unless overridden                            | `<Alert tone="warning">Storage almost full</Alert>`                    |
| Progress                                                                    | Native progress, max=100; omit value for indeterminate                | `<Progress aria-label="Upload progress" value={45} />`                 |
| StatCard                                                                    | `label`, `value`, optional `detail`                                   | `<StatCard label="Members" value={12} />`                              |
| Table, TableHead, TableBody, TableRow, TableHeader, TableCell, TableCaption | Native elements; TableHeader scope=col; set scope=row for row headers | See DataTable and gallery                                              |

## Navigation

Tabs is the Radix root; compose TabsList (accessible label), TabsTrigger (`value`)
and TabsContent (`value`). Controlled `value/onValueChange` and uncontrolled
`defaultValue` work. `activationMode="manual"` supports expensive panels.
Arrow keys, Home/End, disabled tabs, orientation and direction use Radix behavior.

Accordion requires `type="single"` or `type="multiple"`, and stable item values.
AccordionTrigger wraps the Radix heading. Content mounts when expanded unless
`forceMount` is requested; consumers supplying forceMount own visibility styling.

Breadcrumb composes BreadcrumbList, BreadcrumbItem and native Link/span. Put
`aria-current="page"` on the current item. Pagination is controlled and one-based:
`page`, `pageCount`, `onPageChange`; visible neighbours plus first/last keep output
bounded for large totals. Optional `labels` localizes previous/next/page names.

Stepper is a noninteractive ordered list: `steps: {id,label,description?}[]` and
`current` ID. Timeline/TimelineItem are native ol/li primitives; compose time,
headings and text without changing reading order.

## Overlays

Roots and unstyled semantic parts retain Radix APIs. Use `asChild` with Button
for triggers/actions instead of nesting buttons. Provide titles, descriptions
and visible close actions. Content wrappers forward refs and standard primitive
props, including autofocus hooks and Escape/outside interaction callbacks.

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Edit</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogTitle>Edit profile</DialogTitle>
    <DialogDescription>Update your display name.</DialogDescription>
    <Field label="Name">
      <Input name="name" />
    </Field>
    <DialogClose asChild>
      <Button>Done</Button>
    </DialogClose>
  </DialogContent>
</Dialog>
```

| Family              | Parts and behavior                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------- |
| Dialog              | Trigger, Content, Title, Description, Close, Portal; modal=true by default                  |
| AlertDialog         | Trigger, Content, Title, Description, Action, Cancel, Portal; Cancel receives initial focus |
| Drawer              | Trigger, Content, Title, Description, Close; Dialog behavior; side=end or start             |
| Popover             | Trigger, Content, Close, Anchor, Portal; content sideOffset=8; default nonmodal             |
| DropdownMenu        | Trigger, Content, Item, Label, Group, Separator, Portal; Item uses onSelect                 |
| Tooltip             | Convenience content/children/delayDuration=400; child must accept DOM props/ref             |
| Tooltip composition | TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent, TooltipPortal                 |
| Toast               | ToastProvider + ToastViewport once per scope; Toast root, Title, Description, Action, Close |

Content is **not automatically portalled** for Radix wrappers, so scoped tokens
inherit. Add the corresponding Portal when clipping/stacking requires it; pass a
container inside the themed scope or put matching tokens on your portal container.
Avoid transforms/overflow clipping on ancestors of fixed dialog content. Drawer
can use DialogPortal because it shares the Dialog primitive.

Toast is a consumer-owned composable system, not a global imperative singleton.
Use `open/onOpenChange`, `duration` and Radix `type` for announcement urgency.
ToastAction requires `altText`. The viewport supports F8 focus and pause/swipe
behaviors from Radix. Actions requiring a response belong in a dialog.

## Product controls

- **CopyButton:** `text`, optional `onCopyResult(boolean)`, normal Button props.
  Reports success/error via status; on failure reveals selectable manual-copy text.
- **PasswordInput:** native input props, type controlled internally; labelled
  visibility toggle with aria-pressed. Password remains in the same DOM input.
- **SearchInput:** string `value/defaultValue`, `onValueChange`, optional native
  `onChange`; clear calls onValueChange (not a fabricated change event), returns focus.
- **FileUpload:** required `label`; `files/defaultFiles/onFilesChange`, `accept`,
  `multiple=false`, `maxSize=Infinity` bytes, `maxFiles` defaults 1 or unlimited,
  `onReject({file,reason}[])`. Each selection replaces the current list. Removals
  call onFilesChange. No network, progress simulation or server validation.
  The picker is cleared to allow reselection; submit `files` using your own
  FormData. Native input files are not the controlled list and are not relied on
  for form submission. Form reset must reset your controlled files explicitly.
- **AsyncButton:** consumer owns `status: idle|loading|success|error` and async work.
  `preventRepeat=true`, successText=Saved, errorText=Try again. Original label
  reserves width; larger translated status text may still expand the button.
- **CommandPalette:** separate entry, `open/onOpenChange`, `commands` with stable
  id, label, optional disabled, onSelect. Defaults title=Commands, shortcut=mod+k.
  Hotkey ignores typing targets. No command business logic is executed on search.
- **DataTable:** separate entry; required rows, columns, getRowId, caption. Column
  has id/header/value, optional cell/sortable. `filter/defaultFilter/onFilterChange`,
  `sort/defaultSort/onSortChange`, `page/defaultPage/onPageChange`,
  `selectedKeys/defaultSelectedKeys/onSelectionChange`, `selectable=false`,
  `pageSize=10`. Sort is `{column,direction}` or null; page is one-based. Filter and
  sort changes request page 1; out-of-range pages display the last available page.
  Selection persists across filtering/pagination; select-all affects visible page.
  Client-side only, no virtualization/server data fetching/column resizing.

## Signature components

| Component             | Props/defaults and usage                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SpotlightCard         | `effect=true`; pointer CSS variables, no frame-by-frame React state. Touch/reduced-motion skip effect; keyboard focus border. `<SpotlightCard>...</SpotlightCard>` |
| BorderBeam            | Wrapper; duration=6 seconds, color=primary, radius=xl, animated=true; reduced motion static border. `<BorderBeam duration={8}><Card>...</Card></BorderBeam>`       |
| AnimatedTabs          | Same root as Tabs. Use AnimatedTabsList/Trigger/Content; measured indicator updates on resizing, labels, orientation and active value                              |
| Reveal                | once=true, distance=12px, duration=350ms; visible SSR, viewport-triggered Web Animation with cleanup                                                               |
| NumberTicker          | value required, locale=en-US, Intl format options, duration=600ms. Final value only in accessible text; no live region spam                                        |
| CopyCommand           | packageName=@velori/ui; optional npm/pnpm/yarn/bun commands map; package-manager select and CopyButton fallback                                                    |
| ComponentPreview      | preview ReactNode, code string, optional codeContent and viewportSizes=[320,768,1024]; scoped theme, tabs, width controls, copy; no editor                         |
| BentoGrid / BentoItem | Grid uses three columns, stacks below 640px. Item span=1, accepts 2/3; DOM reading order is unchanged                                                              |
| AnimatedList          | items/getKey/renderItem required, duration=220ms; stable keyed li wrappers, enter and FLIP reorder; removals immediate                                             |

ComponentPreview width is capped by its container; it does not emulate an iframe
or independent CSS viewport/media queries. Use a real narrow browser for testing.
NumberTicker uses tabular numerals; applications can reserve min-width for large
changes. Explicit locale avoids server/client locale mismatch.

## Chromatic collection

See [Chromatic themes](chromatic-themes.md) for ThemeSurface, Button.effect,
Card.effect, SpotlightCard.spotlightColor, palette tokens and live examples.
