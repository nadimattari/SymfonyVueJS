# Spec Delta: Topbar Theme Configurator

Status: implemented
Capability id: `theme-configurator`
Parent spec: [`SPEC-v1.md`](SPEC-v1.md)
Capability map: [`capability-map-v1.1.md`](capability-map-v1.1.md)

## Objective

Expose the PrimeVue theme controls used by upstream Sakai in the local topbar, so a developer
starting from this boilerplate can try Primary, Surface, and Preset combinations and have the
choice survive a reload. The consumer is a developer exploring the starter, not an end user
managing application preferences.

Success means a labelled topbar button opens an accessible panel, every control updates the
running PrimeVue theme immediately, the existing dark toggle keeps working, and the selected
combination is restored after a reload without adding a runtime dependency.

## Current Behavior

- `assets/app.js` installs PrimeVue with the Aura preset and a `.p-dark` dark-mode selector.
- `assets/layout/AppLayout.vue` owns an in-memory `darkMode` ref and toggles `.p-dark` on
  `document.documentElement`. Nothing else changes the theme at runtime.
- `assets/layout/AppTopbar.vue` has a dark-mode button and a `<details>` topbar menu, but no
  configurator trigger.
- Upstream Sakai's `AppConfigurator.vue` exposes Primary, Surface, Presets, and a Static/Overlay
  Menu Mode switch. It depends on `useLayout`, which does not exist in this starter.
- The local shell is always responsive: the sidebar collapses on desktop and becomes an overlay
  below the `lg` breakpoint. It has no static/overlay mode to switch.
- `@primeuix/themes` `3.1.1` is already a runtime dependency and exports `$t`, whose chain
  supports `preset()`, `surfacePalette()`, and `use({ useDefaultOptions: true })`.
- No theme choice is persisted; reloading the shell restores Aura in light mode.

## Decisions

1. **Scope:** port Primary, Surface, and Presets only. Omit Menu Mode because the local shell has
   no mode switch. Keep the existing topbar dark toggle as the light/dark control.
2. **Persistence:** store the four theme fields in `localStorage` under `symfonyvuejs:theme:v1`.
   The user confirmed persistence on 2026-11-29.
3. **Dark mode:** include `darkMode` in the same persisted state object so the toggle and the
   palette choices restore together. `AppLayout` remains the single owner of `.p-dark`.
4. **Defaults:** `emerald` primary, `slate` surface, `Aura` preset, light mode. These reproduce
   the current Aura appearance, so an untouched starter looks the same as before this delta.
5. **Controls:** use native `<button>` toggle controls with `aria-pressed` inside labelled
   `<fieldset>` groups instead of PrimeVue `SelectButton`. This is a deliberate local adaptation:
   it avoids a widget dependency in the topbar and gives every control an explicit accessible
   name, while keeping the same upstream choices.
6. **Surface in dark mode:** upstream's `.surfacePalette(palette)` writes the light palette into
   both color schemes and drops Aura's dark surface tokens below the AA contrast baseline. The
   local adapter writes the chosen palette to `colorScheme.light.surface` and Aura's zinc palette
   to `colorScheme.dark.surface`. The Surface control changes light surfaces; dark surfaces keep
   the preset's accessible scale.
7. **Panel placement:** the panel is fixed to the viewport's right edge with a width cap so it
   stays fully on screen at 320px, where the trigger itself is not at the viewport edge.
8. **Failure handling:** malformed, unavailable, or quota-blocked storage falls back to defaults
   and never throws or breaks the shell.

## New Behavior

1. Add `assets/layout/theme-state.js` with the persisted state shape, the upstream palette data,
   pure normalization/read/write helpers, and the primary-preset extension builder. It imports
   no UI framework so `node:test` can exercise it directly.
2. Add `assets/layout/theme-apply.js` that applies a normalized state through
   `$t().preset(...).preset(...).surfacePalette(...).use({ useDefaultOptions: true })` using the
   already-installed Aura, Lara, and Nora presets. It does not touch `.p-dark`.
3. Add `assets/layout/AppConfigurator.vue`: a panel identified by `theme-configurator` with
   labelled Primary, Surface, and Presets groups; each control reports its selection with
   `aria-pressed` and has a visible focus ring.
4. Wire a `pi-palette` trigger into `AppTopbar.vue` with `aria-label="Theme configurator"`,
   `aria-controls="theme-configurator"`, and `:aria-expanded`. The panel closes on trigger
   activation, Escape (returning focus to the trigger), an outside pointer press, and route
   navigation.
5. Wire `AppLayout.vue` to read and apply the stored state during setup, update it through one
   `updateTheme` path that persists and reapplies, and keep `darkMode` as a computed view of that
   state.
6. Add `tests/frontend/theme-state.test.js` and `tests/frontend/theme-configurator.test.js` to
   the existing `node:test` suite. Prove them RED before implementation.

## Commands

Frontend commands run inside `sf-node`; the host does not need Node or npm.

```bash
make dev-up
make npm-build
docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/theme-state.test.js tests/frontend/theme-configurator.test.js
make npm-lint npm-test npm-build
make dev-test
```

Browser checks against `http://localhost:9180` after the build:

```bash
node /tmp/opencode/axe-themes.cjs
node /tmp/opencode/pa11y-themes.cjs
node /tmp/opencode/b15-final-checks.cjs
node /tmp/opencode/check-doc-links.mjs
```

These are local verification scripts kept outside the repository; no E2E runner is added.

## Project Structure

| Path | Change |
|---|---|
| `assets/layout/theme-state.js` | New pure state adapter and palette data |
| `assets/layout/theme-apply.js` | New PrimeVue theme application bridge |
| `assets/layout/AppConfigurator.vue` | New accessible configurator panel |
| `assets/layout/AppTopbar.vue` | Add trigger, panel wiring, Escape and outside-click handling |
| `assets/layout/AppLayout.vue` | Own persisted theme state and route-close behavior |
| `tests/frontend/theme-state.test.js` | New RED → GREEN state guard |
| `tests/frontend/theme-configurator.test.js` | New RED → GREEN markup and wiring guard |
| `docs/stack/plan/capability-map-v1.1.md` | Add the module and its build order |
| `docs/stack/tasks/todo.md` | Task records and final verification |

No workflow, `package.json`, lockfile, or env-file changes. The PrimeUI key remains env-only and
is never read, printed, staged, or committed.

## Code Style

- JavaScript and SFCs use four spaces, double quotes in scripts, and the project's existing
  topbar focus-ring classes.
- Tests use `node:test`, `node:assert/strict`, and describe behavior rather than line numbers.
- Guard assertions read source files as text; they must not import browser-only modules.

## Testing Strategy

- RED first: add both guards and run the focused `node --test` command to prove they fail.
- GREEN: add the state adapter, then the component and wiring, keeping each increment green.
- Full suite: `make npm-lint npm-test npm-build` and `make dev-test`.
- Browser: open the panel with mouse and keyboard, select each control kind, press Escape,
  click outside, navigate routes, and reload to confirm persistence.
- Accessibility: rerun axe/pa11y in light and dark with the panel open, plus keyboard/focus and
  320/768/1024/1440 viewport sweeps. Zero console errors are required.
- Manual checks that remain untested: screen reader, true 200% zoom/reflow, forced-colors, and
  reduced-motion.

## Boundaries

- **Always:** run gates before commit; keep `/api/*`, auth, mail, observability, and the two
  catch-all targets untouched; cite official docs for framework/runtime decisions.
- **Ask first:** adding runtime dependencies, changing CI workflow files, adding Menu Mode,
  changing the storage key, or persisting any other setting.
- **Never:** read or print real PrimeUI keys, weaken an existing gate, add a second dark-mode
  owner, or move overlay targets out of `#main-content`.

## Success Criteria

- [x] Both focused guards are proven RED before implementation and GREEN after it (C2 RED 5/0;
      C4 GREEN 16/16 after the dark-surface regression guard).
- [x] Primary, Surface, and Preset choices change the live PrimeVue theme and survive reload.
      Surface applies to light surfaces; dark keeps the preset's zinc scale (Decision 6).
- [x] The dark toggle still drives `.p-dark` and its `aria-pressed` state.
- [x] The panel has an accessible name, `aria-expanded`/`aria-controls`, labelled groups, and
      visible focus rings; Escape restores focus to the trigger; outside click and route change
      close it.
- [x] `make npm-lint npm-test npm-build` (88 JS tests) and `make dev-test` (21 tests / 106
      assertions) pass.
- [x] axe (76 checks), pa11y (36 checks), keyboard/focus, viewport, route, and zero-console-error
      sweeps pass with the panel open in both themes.
- [x] Internal links in changed docs resolve (91 links) and `make help` still matches the README
      table.
- [x] No workflow, dependency, lockfile, env-file, catch-all, or PrimeUI-key changes are made.

## Out of Scope (Deferred)

- Static/Overlay Menu Mode and any other upstream layout setting.
- A user-facing preferences page or account-scoped storage.
- Service-worker or server-side theme hydration.
- Folding this delta into `SPEC-v1.md`; that happens after implementation and verification.

## Open Questions

None. Scope and persistence were confirmed by the human on 2026-11-29.

## Sources

- Upstream port reference:
  <https://github.com/primefaces/sakai-vue/blob/master/src/layout/AppConfigurator.vue>, fetched
  to `/tmp/opencode/AppConfigurator-upstream.vue` for this delta.
- Local Sakai layout reference:
  <https://github.com/nadimattari/symfony-frankenphp/tree/c4896b8/assets/layout>
- Installed `@primeuix/themes` `3.1.1` README and `dist/index.d.mts` for `$t`, `usePreset`, and
  preset subpaths.
- Tailwind manual dark mode: <https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually>
- MDN `Window.localStorage`:
  <https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage>
- WAI-ARIA button pattern for `aria-pressed`:
  <https://www.w3.org/WAI/ARIA/apg/patterns/button/>
- MDN `HTMLFieldSetElement`/`<legend>` grouping:
  <https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset>
