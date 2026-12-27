# Building with Tiny Editor

## Setup

- No provider is needed. Load the bundle and stylesheet, and take everything from `window.TinyEditor`.
- Dark mode: put the class `dark` on `<html>`. There is no other theme switch.
- Toasts: render `<Toaster theme="light" />` once (or `"dark"`; it does not follow the `dark` class here), then call `toast("Saved")`, `toast.success(...)`, `toast.error(...)` from `window.TinyEditor`.
- `Sidebar` must be inside `SidebarProvider`, with the page content in `SidebarInset`.
- Text direction: wrap in `DirectionProvider` for right-to-left layouts.

## Components are React Aria, not plain HTML or Radix

- Buttons take `onPress` and `isDisabled`, not `onClick` and `disabled`. `Button` variants: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`; sizes `xs`, `sm`, `default`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`.
- Overlays: the trigger component wraps two children, the button and the overlay. `<DialogTrigger><Button>Open</Button><Dialog>...</Dialog></DialogTrigger>`. The same goes for `TooltipTrigger`, `PopoverTrigger`, `SheetTrigger` and `DropdownMenuTrigger`. There is no `asChild` and no `DialogContent`.
- Props differ per component, so read `components/<Name>/README.md` before using one.

## Styling

Style with Tailwind classes that use the theme's names. The stylesheet is already compiled: a class that is not in `components/bundle.css` does nothing. Arbitrary values such as `w-[37px]` do not work; use the `style` prop for those.

| For | Classes |
|---|---|
| Surfaces | `bg-background` `bg-card` `bg-muted` `bg-accent` `bg-primary` `bg-secondary` `bg-sidebar` |
| Text | `text-foreground` `text-muted-foreground` `text-primary` `text-primary-foreground` `text-destructive` |
| Type | `text-xs` to `text-4xl`, `font-medium` `font-semibold`, `font-heading` for titles (Source Sans 3); body is IBM Plex Sans |
| Lines and shape | `border` `border-border` `border-dashed`, `rounded-md` `rounded-lg` `rounded-xl` `rounded-full`, `shadow-xs` `shadow-sm` |
| Layout | `flex` `flex-col` `grid` `grid-cols-1` to `grid-cols-6`, `items-*` `justify-*`, `max-w-xs` to `max-w-7xl` |
| Spacing | `gap-` `p-` `px-` `py-` `m-` `mt-` and so on, in steps 0 1 2 3 4 5 6 8 10 12 16 |
| Breakpoints | `sm:` `md:` `lg:` with `flex` `grid` `hidden` `block` `flex-row` `flex-col` `grid-cols-*` only |

In your own CSS use the same tokens: `var(--background)`, `var(--foreground)`, `var(--primary)`, `var(--muted-foreground)`, `var(--border)`, `var(--radius)`, `var(--chart-1)` to `var(--chart-5)`. The green `primary` is for the main action and selected state; everything else is neutral.

## Also on `window.TinyEditor`

- Icons: Phosphor, with an `Icon` suffix, such as `PlusIcon`, `TrashIcon`, `FileTextIcon`, `GearIcon`, `MagnifyingGlassIcon`. Only a selection is included; check `components/bundle.js` before using another.
- Charts: `BarChart`, `Bar`, `LineChart`, `Line`, `XAxis`, `CartesianGrid` and other Recharts parts, used inside `ChartContainer`.

## Where to look

`components/<Name>/README.md` (parts, examples, props), `components/index.d.ts` (types), `components/bundle.css` (every class), `tokens.css` and `tokens.json` (values).

## Example

```jsx
const { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Input, Label, PlusIcon } = window.TinyEditor

<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>New document</CardTitle>
    <CardDescription>Give it a name to get started.</CardDescription>
  </CardHeader>
  <CardContent className="flex flex-col gap-2">
    <Label htmlFor="name">Name</Label>
    <Input id="name" placeholder="Untitled" />
  </CardContent>
  <CardFooter className="gap-2">
    <Button onPress={create}><PlusIcon /> Create</Button>
    <Button variant="outline">Cancel</Button>
  </CardFooter>
</Card>
```
