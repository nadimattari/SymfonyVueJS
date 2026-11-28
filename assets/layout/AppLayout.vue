<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

import { focusRouteContent } from "../router/accessibility.js";
import AppTopbar from "./AppTopbar.vue";

const main = ref(null);
const route = useRoute();
const darkMode = ref(false);
const menuCollapsed = ref(false);
const mobileMenuOpen = ref(false);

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
    () => {
        mobileMenuOpen.value = false;
        focusRouteContent(main.value);
    },
    { flush: "post" },
);

function toggleMenu() {
    if (window.innerWidth <= 991) {
        mobileMenuOpen.value = !mobileMenuOpen.value;
        return;
    }

    menuCollapsed.value = !menuCollapsed.value;
}

function toggleDarkMode() {
    darkMode.value = !darkMode.value;
}
</script>

<!-- Sakai layout wrapper ported from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout -->
<template>
    <div class="layout-wrapper min-h-screen bg-surface-0 text-color dark:bg-surface-950">
        <a
            href="#main-content"
            class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-contrast"
        >
            Skip to content
        </a>

        <AppTopbar
            :dark-mode="darkMode"
            @toggle-menu="toggleMenu"
            @toggle-dark="toggleDarkMode"
        />

        <aside
            id="layout-sidebar"
            class="layout-sidebar fixed left-0 top-14 z-20 hidden border-r border-surface bg-surface-0 p-4 dark:bg-surface-900 lg:block"
            :class="[
                mobileMenuOpen ? 'block w-64' : 'hidden lg:block',
                menuCollapsed ? 'lg:w-16' : 'lg:w-64',
            ]"
        >
            <p class="text-sm text-muted-color">Sakai navigation</p>
        </aside>

        <div
            v-if="mobileMenuOpen"
            class="layout-mask fixed inset-0 z-10 bg-black/40 lg:hidden"
            aria-hidden="true"
            @click="mobileMenuOpen = false"
        ></div>

        <div
            class="layout-main-container pt-14 transition-[margin] duration-200"
            :class="menuCollapsed ? 'lg:ml-16' : 'lg:ml-64'"
        >
            <main id="main-content" ref="main" class="layout-main p-4 lg:p-6" tabindex="-1">
                <RouterView />
            </main>

            <footer class="layout-footer border-t border-surface px-4 py-3 text-sm text-muted-color">
                PrimeVue 5 · Symfony Reprise
            </footer>
        </div>
    </div>
</template>
