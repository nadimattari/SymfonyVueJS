# Sakai demo route inventory

This is the living parity checklist for T11. It records every primary route from the
reference Sakai router, the local route that satisfies it, and the deviations the V1
starter keeps deliberately. Update the status column after each batch.

Reference: the pinned reference commit
[`c4896b8`](https://github.com/nadimattari/symfony-frankenphp/tree/c4896b8/assets/router)
(`assets/router/index.ts` and `assets/views/**`). Local routes are built by
`assets/router/routes.js` from the `routes-demo-*.js` batches. PrimeVue 5 component
imports are verified against <https://primevue.org/vite/#verify>.

## Status summary

```mermaid
flowchart LR
    Upstream["28 primary upstream routes"] --> Covered["17 covered"]
    Upstream --> Partial["1 partial"]
    Upstream --> Pending["10 pending"]
    Covered --> Batch1["T10 + T11 batch 1"]
    Covered --> Batch2["T11 batch 2"]
    Covered --> Batch3["T11 batch 3"]
    Covered --> Batch4["T11 batch 4"]
    Covered --> Batch5["T11 batch 5"]
    Covered --> Batch6["T11 batch 6"]
    Covered --> Batch7["T11 batch 7"]
    Partial --> CatchAll["local catch-all"]
    Pending --> Batches["later T11 batches"]
```

`Covered` means the path renders a local page with the same route name. Simplified
content still counts when the route's demo purpose is preserved. `Partial` means the
path renders but the record shape or placement differs. `Pending` means the path
currently falls through to the local catch-all and still needs a batch.

The nested `/uikit/menu/*` children are tracked separately below because the
reference router nests four paths under one unnamed parent record.

## Primary routes

| # | Upstream path | Upstream name | Upstream component | Status | Local route / notes |
|---:|---|---|---|---|---|
| 1 | `/` | `dashboard` | `views/Dashboard.vue` | Covered | `dashboard` in `routes-demo-a.js`; simplified JS dashboard over `/api/demos`, not upstream widgets. |
| 2 | `/uikit/formlayout` | `formlayout` | `views/uikit/FormLayout.vue` | Covered | `formlayout` in `routes-demo-b.js`; JS port with explicit PrimeVue 5 imports, no network calls. Uses the Button `contrast` severity and pinned Select colors because Aura's primary token and dark field token fail 4.5:1 in this Chrome build. |
| 3 | `/uikit/input` | `input` | `views/uikit/Input.vue` | Covered | `input` in `routes-demo-e.js`; JS port with inline country/city/tree fixtures, independent field models, and explicit PrimeVue 5 imports. Every popup-capable component declares `append-to="#overlay-target"` or `append-to="self"`; the target is a persistent container inside `main`. AutoComplete, InputTags, TreeSelect, DatePicker, and InputNumber use local ARIA fixes, and ToggleButton sits in a labelled group. |
| 4 | `/uikit/floatlabel` | `floatlabel` | `views/uikit/FloatLabel.vue` | Covered | `floatlabel` in `routes-demo-d.js`; JS port with explicit imports, inline country/city data, and `vMask` registered as a local directive. InputTags uses a labelled chip-remove button; DatePicker moves `aria-selected` to the grid cell and InputNumber clears `aria-valuenow="null"`. |
| 5 | `/uikit/invalidstate` | `invalidstate` | `views/uikit/InvalidState.vue` | Covered | `invalidstate` in `routes-demo-e.js`; JS port where every invalid control has a visible error linked directly to its focusable element. Password clears invalid ARIA attrs; DatePicker, InputTags, and InputNumber reuse the batch-4 workarounds. |
| 6 | `/uikit/button` | `button` | `views/uikit/Button.vue` | Covered | `button` in `routes-demo-d.js`; slot-order icons, `link` instead of `p-button-link`, generated severity variants, no logo images. SplitButton keeps its popup in the page landmark and restores focus to the dropdown trigger on Escape. |
| 7 | `/uikit/table` | `table` | `views/uikit/Table.vue` | Covered | `table` in `routes-demo-h.js`; JS port with inline customer fixtures, global/column filters, sorting, single selection, pagination, and row expansion. Filter dialogs are portalled to the persistent `#overlay-target` inside `<main>`; they get unique dialog/trigger names, immediate focus and visible focus rings through the shared focus CSS, one compact rule per column, AA-safe button colors, and a shared live-region result. The wide table is a named keyboard-scrollable region. |
| 8 | `/uikit/list` | `list` | `views/uikit/List.vue` | Covered | `list` in `routes-demo-h.js`; JS DataView port with inline product fixtures, list/grid layouts, sorting, pagination, and local cart status. Images become decorative PrimeIcons; the sort listbox and layout button group get explicit accessible names. |
| 9 | `/uikit/tree` | `tree` | `views/uikit/Tree.vue` | Covered | `tree` in `routes-demo-f.js` and linked from `AppMenu.vue`; JS port with one inline file-node fixture shared by Tree and TreeTable, explicit PrimeVue 5 imports, named node toggles/checkboxes, multi-select semantics, a named keyboard-scrollable table region, and a row passthrough that removes invalid `aria-checked`. |
| 10 | `/uikit/panel` | `panel` | `views/uikit/Panels.vue` | Covered | `panel` in `routes-demo-f.js` and linked from `AppMenu.vue`; JS port using PrimeVue 5 slots/headers, Tailwind utilities, local action status, AA-safe severity overrides, named popups/splitter gutters, a valid Fieldset IDREF, and focus restoration for the SplitButton dropdown. |
| 11 | `/uikit/overlay` | `overlay` | `views/uikit/Overlay.vue` | Pending | Needs local Toast/Confirmation wiring; no global services in V1. |
| 12 | `/uikit/media` | `media` | `views/uikit/Media.vue` | Pending | Needs gallery images and PrimeVue 5 split-gallery markup. |
| 13 | `/uikit/menu` | — | `views/uikit/Menu.vue` | Pending | Parent record; four child paths below. Needs explicit menu component imports. |
| 14 | `/uikit/message` | `message` | `views/uikit/Messages.vue` | Pending | Needs local Toast service wiring. |
| 15 | `/uikit/file` | `file` | `views/uikit/File.vue` | Pending | Needs local Toast service wiring. |
| 16 | `/uikit/charts` | `charts` | `views/uikit/Chart.vue` | Pending | Needs `chart.js` and `chartjs-plugin-datalabels`, or a local no-dependency chart demo. |
| 17 | `/uikit/misc` | `misc` | `views/uikit/Misc.vue` | Pending | Remove `badgeClass` and `p-button-warning`; local avatar images. |
| 18 | `/blocks` | `blocks` | `views/utilities/Blocks.vue` | Pending | Needs a local `BlockViewer` implementation and block images; code snippets contain v3 residue. |
| 19 | `/utilities/icons` | `icons` | `views/utilities/Icons.vue` | Pending | Needs a local `icons.json` fixture. |
| 20 | `/pages/timeline` | `timeline` | `views/pages/Timeline.vue` | Covered | `timeline` in `routes-demo-c.js`; JS port with explicit Timeline/Card imports, static inline events, Tailwind-only markers, no product images or legacy SCSS. |
| 21 | `/pages/empty` | `empty` | `views/pages/Empty.vue` | Covered | `empty` in `routes-demo-c.js`; minimal JS page using Tailwind surface classes. |
| 22 | `/pages/crud` | `crud` | `views/pages/Crud.vue` | Covered | `crud` in `routes-demo-a.js`; read-only Demo API instead of ProductService, and no auth meta. |
| 23 | `/documentation` | `documentation` | `views/utilities/Documentation.vue` | Covered | `documentation` in `routes-demo-b.js`; rewritten for this stack, no legacy `app-code` SCSS. |
| 24 | `/landing` | `landing` | `views/pages/Landing.vue` | Pending | Top-level upstream page; needs six local widgets and landing images. |
| 25 | `/pages/notfound` | `notfound` | `views/pages/NotFound.vue` | Partial | Local catch-all named `not-found`, nested inside `AppLayout`; upstream is a top-level named route. |
| 26 | `/auth/login` | `login` | `views/pages/auth/Login.vue` | Covered | `login` in `routes-demo-g.js`; static form with local validation and `role="status"` feedback, no store, query handling, guard, or network call. |
| 27 | `/auth/access` | `accessDenied` | `views/pages/auth/Access.vue` | Covered | `accessDenied` in `routes-demo-g.js`; static demo page with a dashboard link, no role checks. |
| 28 | `/auth/error` | `error` | `views/pages/auth/Error.vue` | Covered | `error` in `routes-demo-g.js`; static demo page with a dashboard link, no login or recovery flow. |

## Nested menu routes

| Upstream path | Upstream component | Status | Notes |
|---|---|---|---|
| `/uikit/menu` | `views/uikit/menu/PersonalDemo.vue` | Pending | Child of the unnamed `/uikit/menu` parent. |
| `/uikit/menu/seat` | `views/uikit/menu/SeatDemo.vue` | Pending | Tailwind-only upstream child. |
| `/uikit/menu/payment` | `views/uikit/menu/PaymentDemo.vue` | Pending | Tailwind-only upstream child. |
| `/uikit/menu/confirmation` | `views/uikit/menu/ConfirmationDemo.vue` | Pending | Tailwind-only upstream child. |

## Deliberate deviations

| Area | V1 behavior | Reason |
|---|---|---|
| Auth | `/auth/*` will render static UI; `requiresAuth` and `requiresRole` are not ported. | V1 excludes authentication; T10's only guard validates demo ids. |
| CRUD | `/pages/crud` reads `/api/demos` and is read-only. | The starter has no ProductService or domain data model. |
| Dashboard | Simplified page over the Demo API. | Upstream widgets require `chart.js` and a separate dashboard data layer. |
| 404 | Local catch-all named `not-found` renders `NotFoundView.vue` inside the Sakai shell. | One fallback covers every unknown path without a second top-level layout. |
| Local-only routes | `/pages/crud/:demoId` and the `/pages/source` menu link are not in the reference router. | Demo-detail guard proof and a local source link; `/pages/source` currently resolves to the catch-all. |
| Styling | Tailwind 4 + `tailwindcss-primeui` replaces upstream SCSS, PrimeFlex, flags CSS, and the `.app-dark` class. A global `#main-content` focus-visible rule forces an immediate emerald ring and disables PrimeVue's outline transition; floated labels use AA-safe colors. | Approved V1 stack uses `.p-dark`, JS SFCs, and no PrimeFlex. PrimeVue animates `outline-color`, which makes an immediate computed-style check read the ring as transparent. |
| Components | PrimeVue components are imported per SFC; no global component registry, `ToastService`, `DialogService`, or `ConfirmationService`. | PrimeVue 5's plugin is configuration-only in this app. |
| Assets/data | No `/demo/images/**`, `/demo/data/**`, or upstream demo endpoints are copied verbatim. | Keep the starter small; later batches use inline data or local fixtures. |
| Form purpose | Form Layout inputs carry WCAG 1.3.5 `autocomplete` tokens; the State control does not. | PrimeVue 5 `Select` renders a `<span role="combobox">`, not a native input, so `address-level1` cannot be exposed. The demo collects no data; the control keeps its accessible name via `aria-labelledby`. |
| Menu | `AppMenu.vue` omits upstream entries for routes that are still pending: Menu, Message, File, Charts, Misc, Blocks, Icons, Landing, and Auth. Covered UI-component routes, including Invalid State, Tree, and Panel, are linked. | Pending routes would be dead links; covered routes are discoverable from the labelled Sakai menu. |
| Timeline | Static event data, Tailwind marker colors, and no "Read more" button or product image. | Starter has no demo asset tree; a no-op button would add a dead control. |
| Button variants | Repeated severities are generated from local arrays. Aura's primary, success, warning, info, help, and danger tokens are overridden with AA-safe Tailwind classes; SplitButton dropdown triggers get `menuButtonProps.aria-label` and the fourth loading button gets `icon-only` plus a label. Upstream Templating, Rounded Text, Rounded Outlined, and ButtonGroup icon variants are omitted because they add no new component behavior. | The default tokens fail 4.5:1 on white in this Chrome build, and PrimeVue documents `menuButtonProps` as the way to name the dropdown trigger. See <https://primevue.dev/llms/components/splitbutton.md>. |
| InputTags semantics | PrimeVue 5 renders the root as `role="listbox"` with a nested `role="combobox"`, which axe rejects. The local passthrough changes the root to `role="group"`, removes `aria-orientation`, and names it with `aria-labelledby`. A custom `#chip` slot replaces the focusable `aria-hidden` remove SVG with a labelled 24×24 button. | The official component documents the label props and root passthrough option: <https://primevue.dev/llms/components/inputtags.md>. This keeps keyboard tag entry while avoiding invalid ARIA ownership. |
| DatePicker / InputNumber ARIA | DatePicker passthrough moves `aria-selected` from the day span to its grid cell, and light-mode selected-day colors are overridden to an AA-safe emerald token. InputNumber removes the imperative `aria-valuenow="null"` on focusout and keydown. | PrimeVue 5 emits invalid ARIA in these two states; axe reports `aria-valid-attr-value` without the overrides. Aura's light selected-day token is white on `#10b981` (2.54:1), while the dark token already passes. |
| SplitButton focus | The popup uses `append-to="self"`; the dropdown gets `menuButtonProps.aria-label`, menu item `aria-level` is nulled, and Escape restores focus when the popup is removed. | `TieredMenu.onEscapeKey()` clears its focus target before trying to restore it, so the browser drops focus to `<body>`. Observing popup removal restores focus without a timing-dependent timeout. See <https://primevue.dev/llms/components/splitbutton.md>. |
| Batch-4 fixtures | Input and Invalid State use inline country, city, and tree-node arrays instead of `CountryService` / `NodeService` demo endpoints. | The V1 starter has no demo-data controller or `/demo/images/**` asset tree; inline data keeps both routes self-contained. |
| Batch-5 tree fixtures | Tree and TreeTable share one inline file-node hierarchy instead of `NodeService` endpoints. Node toggles and checkboxes get explicit names through the Tree/TreeTable passthrough APIs, both widgets declare `aria-multiselectable`, TreeTable rows null PrimeVue's invalid `aria-checked`, and the fixed-width table container is a named keyboard-scrollable region. | Keeps the route self-contained, makes off-screen columns reachable at 320px, and avoids axe `button-name`, `label`, and `aria-allowed-attr` violations. See <https://primevue.dev/llms/components/tree.md> and <https://primevue.dev/llms/components/treetable.md>. |
| Batch-5 panels | Toolbar, Accordion, Tabs, Panel, Fieldset, Card, Divider, and Splitter use PrimeVue 5 slots/variants and Tailwind, with no `p-button-*` or `p-toolbar-separator`. Buttons update a visible `role="status"` region; the Panel toggle gets an explicit id while Fieldset keeps PrimeVue's generated IDREF and visible "Legend" name; Menu and SplitButton null item `aria-level`; splitter gutters are named. | Replaces removed v3 classes, keeps actions observably local, avoids duplicate ids and dangling IDREFs, names focusable separators, and prevents `aria-allowed-attr` in open popups. See <https://primevue.dev/llms/components/toolbar.md>, <https://primevue.dev/llms/components/menu.md>, <https://primevue.dev/llms/components/splitbutton.md>, and <https://primevue.dev/llms/components/splitter.md>. |
| Batch-6 auth pages | The three auth routes nest under `AppLayout` instead of reproducing upstream's full-screen `AppConfig simple` shell; missing `/demo/images/**` SVGs become `aria-hidden` PrimeIcons; copy fixes "permisions"/"Occured"; the login form has local validation, an id-linked `role="alert"` per field, an in-`<main>` `role="status"` result, `autocomplete` through Password `inputProps`, keyboard-accessible show/hide buttons that restore focus after the slot swaps, `tabindex="-1"` headings that accept the SPA route focus hook, AA-safe severity colors applied to the `asChild` RouterLink, and no store, guard, redirect, or submission. | Preserves the skip link, `<main>`, route focus management, and dark-mode toggle on every route; keeps the starter self-contained, WCAG 2.5.8-compliant, and free of an accidental auth flow in V1. See <https://primevue.dev/llms/components/button.md> and <https://primevue.dev/llms/components/password.md>. |
| Batch-7 table/list fixtures | Table and List use inline customer/product arrays and decorative PrimeIcons instead of `CustomerService`/`ProductService` endpoints and `/demo/images/**`. DataTable keeps global/column filters, sorting, selection, pagination, and row expansion; DataView keeps list/grid layouts, sorting, pagination, and local cart feedback. Column passthrough names every filter trigger/dialog, limits each popover to one rule, applies AA-safe colors, and focuses the dialog on mount; the shared `#main-content` focus CSS keeps that focus visible because the dialog now portals into persistent content. The same CSS removes the overlay animation because PrimeVue's shared overlay-click bus can otherwise reach a leaving dialog whose internal overlay reference is already null. A persistent live region reads the DataTable's full filtered total, so paginated pages and expanded detail rows do not skew the count; single-select Agent/Status filters use `EQUALS` instead of `IN`, dates use local-time constructors/parsing, activity ranges survive PrimeVue's Clear button, and `role="region"` makes the wide table keyboard-scrollable. `FilterMatchMode` and `FilterOperator` come from `@primevue/core/api` because installed PrimeVue 5.0.5 does not ship the `primevue/api` path shown in current docs. | V1 has no demo-data or image tree; self-contained fixtures avoid network calls while preserving the component demos. Unique names, immediate overlay focus, AA-safe colors, and consistent date handling are required for axe 4.13 and zero console errors in both themes. The import path and overlay behavior were verified against the installed `node_modules` and official docs; see <https://primevue.dev/llms/components/datatable.md>, <https://primevue.org/datatable/#accessibility>, and <https://primevue.dev/llms/components/dataview.md>. |
| Popup landmarks | Every overlay-capable component used in the demo declares `append-to="#overlay-target"` or `append-to="self"`. `#overlay-target` is a persistent `div` inside `<main>` (`assets/layout/AppLayout.vue`), guarded by `tests/frontend/overlay-targets.test.js`. | Their default `appendTo="body"` places visible content outside every landmark, which axe reports as `region`, and an anchor inside a route view is unmounted during SPA navigation, corrupting Vue's DOM patch. A persistent anchor inside `<main>` preserves landmark navigation across routes. See <https://primevue.dev/llms/components/select.md>. |
| TreeSelect node toggles | `pcTree.nodeToggleButton` supplies `Expand <label>` / `Collapse <label>` names through the Tree passthrough API. | PrimeVue renders icon-only toggle buttons with no accessible name; axe reports `button-name` when the panel opens. See <https://primevue.dev/llms/components/treeselect.md> and <https://primevue.dev/llms/components/tree.md>. |
| Input focus/contrast | The global focus rule now also covers `[role="listbox"]` and `[role="tree"]`. Light-mode addons, placeholders, and unselected toggle labels use `slate-700`; the InputGroup Search button uses `emerald-700`. | PrimeVue programmatically focuses list/tree containers with `tabindex="-1"`, and Aura's muted tokens fall below 4.5:1 on light surfaces. |
| AutoComplete multiple chips | The selected-chip container is `role="group"` with `aria-label="Selected countries"`; chip items and the embedded input wrapper are `role="presentation"`, option-only attributes are nulled, and the remove icon is removed from the tab order. No `aria-label` overrides the visible AutoComplete label on the combobox. | PrimeVue nests the combobox inside the chip `<ul>`, so `list`/`listbox` roles produce `aria-required-children` and invalid option attributes. See <https://primevue.dev/llms/components/autocomplete.md>. |
| Invalid-state error linkage | `inputProps` and nested `pcInputText.root` / Select `label` passthrough put error IDs on focusable inputs and comboboxes, not wrapper elements. | Chrome's AX tree showed descriptions on generic ancestors while the controls had none; axe does not catch that mismatch. |
| Input field independence | `textarea`, `keyword`, and `confirm` use separate models from `text`. | A shared model mirrored typed text into four unrelated demos. |
| Names and target sizes | ToggleButton keeps its visible Yes/No name inside a labelled group; Rating stars and InputNumber steppers are at least 24 CSS px. | WCAG 2.5.3 requires the visible label in the accessible name, and WCAG 2.5.8 requires 24 px targets; PrimeVue's defaults failed both. |

## Batch ledger

| Batch | Routes added | Implementation files | Verification |
|---|---|---|---|
| T10 | `/`, `/pages/crud`, `/pages/crud/:demoId` | `Dashboard.vue`, `CrudDemo.vue`, `DemoTable.vue`, `routes-demo-a.js`, `router.test.js` | `npm run lint`, `npm run build`, `npm test`, `dev-test`, browser, axe/pa11y |
| T11 batch 1 | `/uikit/formlayout`, `/documentation` | `FormLayout.vue`, `Documentation.vue`, `routes-demo-b.js`, `routes.js`, `router.test.js` | `npm run lint`, `npm run build`, `npm test`, browser, axe/pa11y |
| T11 batch 2 | `/pages/empty`, `/pages/timeline` | `Empty.vue`, `Timeline.vue`, `routes-demo-c.js`, `routes.js`, `router.test.js` | `node --test` (RED → GREEN), `npm run lint`, `npm run build`, `npm test`, browser, axe/pa11y |
| T11 batch 3 | `/uikit/floatlabel`, `/uikit/button` | `FloatLabel.vue`, `Button.vue`, `routes-demo-d.js`, `routes.js`, `app.css`, `router.test.js` | `node --test` (RED → GREEN), `npm run lint`, `npm run build`, `npm test`, browser, static + dynamic axe/pa11y, keyboard, focus visibility, SplitButton Escape, 320/768/1024/1440 viewports, zero console errors; screen reader, 200% zoom, and forced colors remain manual/untested |
| T11 batch 4 | `/uikit/input`, `/uikit/invalidstate` | `Input.vue`, `InvalidState.vue`, `routes-demo-e.js`, `routes.js`, `app.css`, `router.test.js` | `node --test` (RED → GREEN), `npm run lint`, `npm run build`, `make npm-test`, browser, static + dynamic axe/pa11y (filled, tag entry, selected AutoComplete chip, and open overlays), keyboard/ARIA checks including direct error linkage and independent fields, focus visibility, 320/768/1024/1440 viewports, zero console errors; screen reader, 200% zoom, forced colors, and reduced motion remain manual/untested |
| T11 batch 5 | `/uikit/tree`, `/uikit/panel` | `AppMenu.vue`, `Tree.vue`, `Panels.vue`, `routes-demo-f.js`, `routes.js`, `router.test.js` | `node --test` (RED → GREEN), `make npm-lint npm-build npm-test`, browser, static + dynamic axe/pa11y (expanded/selected tree nodes, toggled panels, and both open menus), targeted runtime assertions for sidebar reachability, multi-select semantics, Fieldset IDREF/name, splitter gutter names, and keyboard scrolling of the TreeTable region, keyboard/ARIA checks including Tree/TreeTable selection, Tab activation, Panel toggle, and SplitButton Escape focus, focus visibility, 320/768/1024/1440 viewports, zero console errors; screen reader, 200% zoom, forced colors, and reduced motion remain manual/untested |
| T11 batch 6 | `/auth/login`, `/auth/access`, `/auth/error` | `Login.vue`, `Access.vue`, `Error.vue`, `routes-demo-g.js`, `routes.js`, `router.test.js` | `node --test` (RED → GREEN), `make npm-lint npm-build npm-test`, browser, static + dynamic axe/pa11y in light and dark themes (invalid/valid login, revealed password, both dashboard links), targeted runtime assertions for id-linked errors, `role="status"` text, keyboard toggle focus retention, link navigation, and SPA router push/forward focus landing on each `h1[tabindex="-1"]`, focus visibility, 320/768/1024/1440 viewports, zero console errors; screen reader, 200% zoom, forced colors, and reduced motion remain manual/untested |
| T11 batch 7 | `/uikit/table`, `/uikit/list` | `Table.vue`, `List.vue`, `routes-demo-h.js`, `routes.js`, `app.css`, `router.test.js` | `node --test` (RED → GREEN), `make npm-lint npm-build npm-test`, browser, static + dynamic axe/pa11y in light and dark themes (all seven filter popovers, global/column filtering, sorting, row expansion, paginator, DataView sort/layout/cart/paginator), targeted keyboard and `role="status"` assertions (including full-result counts with expansion/paging and singular grammar), activity Clear → retype and non-UTC date reproductions, filter-overlay focus/focus-ring and stale-overlay-event checks, SPA router push/forward and sidebar-link focus landing on each `h1[tabindex="-1"]`, focus visibility, 320/768/1024/1440 viewports, zero console errors; screen reader, 200% zoom, forced colors, and reduced motion remain manual/untested |
| Later | Remaining rows above | ≤5 files per batch | Same gates, repeated per batch |
