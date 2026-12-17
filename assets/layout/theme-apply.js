/**
 * Applies normalized configurator state to the running PrimeVue theme.
 *
 * `$t()` is provided by the already-installed `@primeuix/themes` package. `useDefaultOptions`
 * keeps the `.p-dark` selector configured in assets/app.js; this module never toggles that class
 * because AppLayout remains the single owner of dark mode.
 *
 * Upstream Sakai calls `.surfacePalette(palette)`, which writes the light palette into both
 * color schemes and makes light presets' dark surfaces unreadable. The local adaptation supplies
 * both color schemes explicitly: the chosen palette for light surfaces and the zinc dark palette
 * for dark surfaces. The Surface control therefore changes light surfaces while dark mode keeps
 * its accessible token scale.
 *
 * PrimeUIX 3.1.1 ships four built-in presets; Sakai exposes only three, so SymfonyVueJS also exposes
 * Material.
 * Sources:
 * - https://github.com/primefaces/primeuix/tree/main/packages/themes
 * - https://github.com/primefaces/sakai-vue/blob/master/src/layout/AppConfigurator.vue
 */
import { $t }   from "@primeuix/themes";
import Aura     from "@primeuix/themes/aura";
import Lara     from "@primeuix/themes/lara";
import Material from "@primeuix/themes/material";
import Nora     from "@primeuix/themes/nora";

import { primaryPresetExtension, surfacePalette } from "./theme-state.js";

export const THEME_PRESETS = Object.freeze({ Aura, Lara, Material, Nora });

/**
 * @param {{ primary: string, surface: string, preset: string }} state Normalized theme state.
 */
export function applyPrimeVueTheme(state) {
    const preset = THEME_PRESETS[state.preset] ?? THEME_PRESETS.Aura;
    const extension = primaryPresetExtension(state.primary) ?? primaryPresetExtension("emerald");
    const surface = surfacePalette(state.surface) ?? surfacePalette("slate");

    // A fresh extension object is built on every call, so extending it is safe.
    extension.semantic.colorScheme.light.surface = surface;
    extension.semantic.colorScheme.dark.surface = surfacePalette("zinc");

    $t().preset(preset).preset(extension).use({ useDefaultOptions: true });
}
