/**
 * Applies normalized configurator state to the running PrimeVue theme.
 *
 * `$t()` is provided by the already-installed `@primeuix/themes` package. `useDefaultOptions`
 * keeps the `.p-dark` selector configured in assets/app.js; this module never toggles that class
 * because AppLayout remains the single owner of dark mode.
 *
 * Source: https://github.com/primefaces/primeuix-nextchapter/tree/master/packages/themes
 */
import { $t } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";
import Lara from "@primeuix/themes/lara";
import Nora from "@primeuix/themes/nora";

import { primaryPresetExtension, surfacePalette } from "./theme-state.js";

const presets = { Aura, Lara, Nora };

/**
 * @param {{ primary: string, surface: string, preset: string }} state Normalized theme state.
 */
export function applyPrimeVueTheme(state) {
    const preset = presets[state.preset] ?? presets.Aura;
    const extension = primaryPresetExtension(state.primary) ?? primaryPresetExtension("emerald");
    const surface = surfacePalette(state.surface) ?? surfacePalette("slate");

    $t()
        .preset(preset)
        .preset(extension)
        .surfacePalette(surface)
        .use({ useDefaultOptions: true });
}
