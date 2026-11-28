<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

import { focusRouteContent } from "../router/accessibility.js";

const main = ref(null);
const route = useRoute();

watch(
    () => route.fullPath,
    () => {
        focusRouteContent(main.value);
    },
    { flush: "post" },
);
</script>

<!-- Minimal Sakai shell bootstrap; T9 ports the full topbar, menu, sidebar and footer. -->
<template>
    <div class="min-h-screen bg-surface-0 text-color">
        <header class="layout-topbar flex items-center gap-3 border-b border-surface px-4 py-3">
            <span class="pi pi-prime text-primary" aria-hidden="true"></span>
            <span class="font-semibold">SymfonyVueJS</span>
            <span class="text-sm text-muted-color">Sakai shell</span>
        </header>

        <main ref="main" class="layout-main p-4" tabindex="-1">
            <RouterView />
        </main>

        <footer class="layout-footer border-t border-surface px-4 py-3 text-sm text-muted-color">
            PrimeVue 5 · Symfony Reprise
        </footer>
    </div>
</template>
