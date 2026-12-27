# Design sync notes

Publishes the components in `src/components/ui` to the artifact in `artifact.json`. Storybook shape: every story is compared with the repo's own Storybook.

## Commands, from the repo root

1. `node .design-sync/lib/build.mjs` builds the library into `.design-sync/.cache/pkg/` (the repo has no library build; `dist/` is the app).
2. `node .design-sync/lib/reference.mjs` builds the reference Storybook. Use this and not a bare `storybook build`: see InputOTP below.
3. `node .ds-sync/resync.mjs --config .design-sync/config.json --node-modules node_modules --out ./ds-bundle` (add `--remote .design-sync/.cache/remote-sync.json` on a re-sync).

Capturing all 61 components in one run takes about 7 minutes; four `compare.mjs --components ...` runs side by side take about 2.

## Fixes, by symptom

- [GENERAL] tsc stops on `direction.tsx` with TS2883 (pnpm path in an inferred type) -> `build.mjs` tolerates that one error and copies the hand-kept `lib/direction.d.ts`.
- [GENERAL] Previews took 15 s each to build -> Phosphor's barrel file is huge; `storyImports.shim` points it, sonner, recharts, `src/components/ui` and `src/hooks` at the bundle. An icon a story uses must therefore be listed in `lib/extras.ts`, or it is undefined in the preview.
- [GENERAL] A design can only use classes that were compiled -> `lib/styles.css` lists layout utilities with `@source inline`. Add classes there, and to the table in `conventions.md`.
- [GENERAL] Usage docs had no sub-parts and unreadable examples -> `lib/docs.mjs` writes them from the stories and types. It also holds the map from component to group: a new component needs a line there.
- `guidelinesGlob` is `[]` because the generated docs were otherwise published twice.
- `! preview decorator bundle failed` (.woff2 loader) is harmless: the decorator only toggles the `dark` class. No component needs a provider.
- Overlays showed only their closed trigger -> 13 owned previews (`previews/`) run the story's own `play()` through `lib/story.tsx`. A new story in one of those files needs an `export const X = story(S, "X")` line. `story.tsx` also centres the story, as the repo's Storybook does; without that the toast was cut off and the tooltip flipped below its trigger.
- `previews/ContextMenu.tsx` is a copy of the story: the story imports `Button` from react-aria-components directly and uses `fireEvent`, and neither works in a preview.
- InputOTP and Toaster ended as `sb-error` -> the capture waits for the first element in the root to be visible, and input-otp puts a `<noscript>` first, sonner an empty `<section>`. `reference.mjs` adds an invisible marker in front.
- Toaster: the Storybook capture is cropped to the buttons, without the toast. It was compared by hand from full-page shots on 2026-12-27 and is the same.
- Four story titles differ from the export names -> `titleMap`.

## Known warnings

- `[TOKENS_MISSING]` for `--shiki-*`, `--drawer-swipe-*`, `--nested-drawers`, `--tw-*`: set at run time.
- `[PORTAL?]` for Calendar and ChartContainer, `[GRID_OVERFLOW]` for Calendar: checked on the card, nothing is cut off.
- On React 18 only, the console warns about `inert` in MessageScroller and Questionnaire and about `defaultValue` in InputOTP. They render the same.
- 1px differences in some stories (Bubble Variants, Empty, Item, Message, Table): sub-pixel rounding from the position on the page.
- Sidebar is clipped at the bottom in captures, not in the published card. Its loading skeleton has random widths.

## Re-sync risks

- `previews/ContextMenu.tsx` and `lib/direction.d.ts` are hand-kept copies: compare them with `src/stories/context-menu.stories.tsx` and `src/components/ui/direction.tsx` when those change.
- `lib/story.tsx` covers only what today's `play()` functions use (`getByRole`, `getByText`, `click`, `type`, `tab`). A `play()` that needs more fails with a console warning and shows the closed state.
- The icon and Recharts lists in `lib/extras.ts`, the group map in `lib/docs.mjs` and the class list in `lib/styles.css` do not grow by themselves.
- The marker in `reference.mjs` depends on the markup of input-otp and sonner.
- The source targets React 19, but Claude Design's canvas supplies React 18. `lib/build.mjs` (`react18`) rewrites `<XContext>` providers and gives the listed trigger components a `forwardRef`. New React 19-only code (`use`, form actions, other components used as tooltip triggers) needs the same care: render the cards with React 18's UMD files in place of `ds-bundle/_vendor/react*.js` and look for errors.
- When this was written the project was not a git repository, so `.design-sync/` exists only on the machine that ran the sync.
