<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

import { focusRouteContent } from "../router/accessibility.js";
import {
    DESKTOP_MEDIA_QUERY,
    isMenuExpanded,
    nextMenuState,
    resetMenuState,
} from "./layout-state.js";

import { applyPrimeVueTheme } from "./theme-apply.js";
import {
    browserStorage,
    nextThemeState,
    readThemeState,
    writeThemeState,
} from "./theme-state.js";

import AppFooter  from "./AppFooter.vue";
import AppSidebar from "./AppSidebar.vue";
import AppTopbar  from "./AppTopbar.vue";

const main             = ref(null);
const topbar           = ref(null);
const route            = useRoute();
const storage          = browserStorage();
const theme            = ref(readThemeState(storage));
const darkMode         = computed(() => theme.value.darkMode);
const configuratorOpen = ref(false);
const menuCollapsed    = ref(false);
const mobileMenuOpen   = ref(false);
let restoreMenuFocus   = false;

// Apply before mount so the first paint uses the stored preset, palette, and dark preference.
applyPrimeVueTheme(theme.value);

// Tailwind's `lg` breakpoint and this matchMedia query share one boundary:
// https://tailwindcss.com/docs/responsive-design
// https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia
const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
const desktop      = ref(desktopQuery.matches);
const menuExpanded = computed(() =>
    isMenuExpanded({
        desktop       : desktop.value,
        menuCollapsed : menuCollapsed.value,
        mobileMenuOpen: mobileMenuOpen.value,
    }),
);

function onBreakpointChange(event) {
    desktop.value        = event.matches;
    const next           = resetMenuState();
    menuCollapsed.value  = next.menuCollapsed;
    mobileMenuOpen.value = next.mobileMenuOpen;
    restoreMenuFocus     = false;
}

// https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/change_event
onMounted(() => desktopQuery.addEventListener("change", onBreakpointChange));
onBeforeUnmount(() => desktopQuery.removeEventListener("change", onBreakpointChange));

// Tailwind's custom dark variant is driven by .p-dark:
// https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually
watch(
    darkMode,
    (isDark) => {
        document.documentElement.classList.toggle("p-dark", isDark);
    },
    { immediate: true },
);

watch(
    () => route.fullPath,
    async () => {
        // Route navigation owns focus, so it must not be stolen by the menu.
        restoreMenuFocus       = false;
        mobileMenuOpen.value   = false;
        configuratorOpen.value = false;
        // History navigation can close an inert dialog; focus only after the
        // DOM patch removes inert from the background.
        await nextTick();
        focusRouteContent(main.value);
    },
    { flush: "post" },
);

// Inert background nodes are removed before this post-flush watcher runs.
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/inert
watch(
    mobileMenuOpen,
    (open) => {
        if (open || !restoreMenuFocus) {
            return;
        }

        restoreMenuFocus = false;
        topbar.value?.focusMenuButton();
    },
    { flush: "post" },
);

function toggleMenu() {
    const next = nextMenuState({
        desktop       : desktop.value,
        menuCollapsed : menuCollapsed.value,
        mobileMenuOpen: mobileMenuOpen.value,
    });

    menuCollapsed.value  = next.menuCollapsed;
    mobileMenuOpen.value = next.mobileMenuOpen;

    if (next.mobileMenuOpen) {
        restoreMenuFocus = false;
    }
}

function closeMobileMenu({ restoreFocus = false } = {}) {
    restoreMenuFocus = restoreFocus;
    mobileMenuOpen.value = false;
}

function updateTheme(patch) {
    theme.value = nextThemeState(theme.value, patch);
    writeThemeState(storage, theme.value);
    applyPrimeVueTheme(theme.value);
}

function toggleDarkMode() {
    updateTheme({ darkMode: !darkMode.value });
}

function selectPrimary(name) {
    updateTheme({ primary: name });
}

function selectSurface(name) {
    updateTheme({ surface: name });
}

function selectPreset(name) {
    updateTheme({ preset: name });
}

function toggleConfigurator() {
    configuratorOpen.value = !configuratorOpen.value;
}

function closeConfigurator() {
    configuratorOpen.value = false;
}
</script>

<!-- Sakai layout wrapper ported from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout -->
<template>
    <div class="layout-wrapper min-h-screen bg-surface-0 text-color dark:bg-surface-950">
        <a
            href="#main-content"
            class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
            :inert="mobileMenuOpen"
        >
            Skip to content
        </a>

        <!-- Sidebar precedes the background in DOM order so desktop Tab order
             follows the visual left-to-right layout. It stays outside the inert
             wrapper so the mobile dialog remains interactive. -->
        <AppSidebar
            :collapsed="menuCollapsed"
            :mobile-open="mobileMenuOpen"
            @close="closeMobileMenu"
        />

        <div
            v-if="mobileMenuOpen"
            class="layout-mask fixed inset-0 z-30 bg-black/40"
            aria-hidden="true"
            @click="closeMobileMenu({ restoreFocus: true })"
        ></div>

        <div :inert="mobileMenuOpen">
            <AppTopbar
                ref="topbar"
                :dark-mode="darkMode"
                :menu-expanded="menuExpanded"
                :theme="theme"
                :configurator-open="configuratorOpen"
                @toggle-menu="toggleMenu"
                @toggle-dark="toggleDarkMode"
                @toggle-configurator="toggleConfigurator"
                @select-primary="selectPrimary"
                @select-surface="selectSurface"
                @select-preset="selectPreset"
                @close-configurator="closeConfigurator"
            />

            <div
                class="layout-main-container pt-14 transition-[margin] duration-200 motion-reduce:transition-none"
                :class="menuCollapsed ? 'lg:ml-16' : 'lg:ml-64'"
            >
                <main id="main-content" ref="main" class="layout-main bg-gray-50 p-4 dark:bg-surface-900 lg:p-6" tabindex="-1">
                    <RouterView />
                    <!-- PrimeVue overlays share a persistent target so route unmounts
                         never remove Teleport anchors from this main landmark. -->
                    <div id="overlay-target"></div>
                </main>

                <AppFooter />
            </div>
        </div>
    </div>
</template>
