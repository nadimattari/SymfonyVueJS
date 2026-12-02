<script setup>
import { PRESET_NAMES, PRIMARY_COLORS, SURFACE_PALETTES } from "./theme-state.js";

defineProps({
    open : { type: Boolean, required: true },
    theme: { type: Object,  required: true },
});

const emit = defineEmits(["select-primary", "select-surface", "select-preset"]);

// Neutral ring keeps the selected swatch distinct from the emerald keyboard focus outline.
const selectedSwatchRing =
    "ring-2 ring-surface-900 ring-offset-2 ring-offset-surface-0 dark:ring-surface-0 dark:ring-offset-surface-900";

// Adapted from upstream Sakai AppConfigurator.vue. The upstream layout-mode switch is
// deliberately omitted: the local shell is responsive and has no static/overlay toggle.
// https://github.com/primefaces/sakai-vue/blob/master/src/layout/AppConfigurator.vue
</script>

<template>
    <section
        v-show="open"
        id="theme-configurator"
        class="fixed right-4 top-14 z-30 w-64 max-w-[calc(100vw-2rem)] rounded-md border border-surface bg-surface-0 p-4 text-color shadow-lg dark:bg-surface-900"
        aria-label="Theme configurator"
    >
        <div class="flex flex-col gap-4">
            <fieldset class="min-w-0 border-0 p-0">
                <legend class="text-sm font-semibold text-muted-color">Primary</legend>
                <div class="flex flex-wrap gap-2 pt-2">
                    <button
                        v-for="color in PRIMARY_COLORS"
                        :key="color.name"
                        type="button"
                        class="h-5 w-5 rounded-full border-0 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        :aria-label="`Primary color: ${color.name}`"
                        :aria-pressed="theme.primary === color.name"
                        :class="theme.primary === color.name ? selectedSwatchRing : null"
                        :style="{
                            backgroundColor:
                                color.name === 'noir' ? 'currentColor' : color.palette[500],
                        }"
                        @click="emit('select-primary', color.name)"
                    ></button>
                </div>
            </fieldset>

            <fieldset class="min-w-0 border-0 p-0">
                <legend class="text-sm font-semibold text-muted-color">Surface</legend>
                <div class="flex flex-wrap gap-2 pt-2">
                    <button
                        v-for="surface in SURFACE_PALETTES"
                        :key="surface.name"
                        type="button"
                        class="h-5 w-5 rounded-full border-0 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        :aria-label="`Surface: ${surface.name}`"
                        :aria-pressed="theme.surface === surface.name"
                        :class="theme.surface === surface.name ? selectedSwatchRing : null"
                        :style="{ backgroundColor: surface.palette[500] }"
                        @click="emit('select-surface', surface.name)"
                    ></button>
                </div>
            </fieldset>

            <fieldset class="min-w-0 border-0 p-0">
                <legend class="text-sm font-semibold text-muted-color">Presets</legend>
                <div class="flex flex-wrap gap-2 pt-2">
                    <button
                        v-for="name in PRESET_NAMES"
                        :key="name"
                        type="button"
                        class="rounded-md border border-surface px-3 py-1 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        :aria-pressed="theme.preset === name"
                        @click="emit('select-preset', name)"
                    >
                        {{ name }}
                    </button>
                </div>
            </fieldset>
        </div>
    </section>
</template>
