<script setup>
import { ref } from "vue";

defineProps({
    darkMode: { type: Boolean, required: true },
    menuExpanded: { type: Boolean, required: true },
});

const emit = defineEmits(["toggle-menu", "toggle-dark"]);
const menuButton = ref(null);
const topbarMenu = ref(null);

function closeTopbarMenu() {
    topbarMenu.value?.removeAttribute("open");
}

defineExpose({
    focusMenuButton: () => menuButton.value?.focus(),
});
</script>

<!-- Sakai topbar ported from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout -->
<template>
    <header
        class="layout-topbar fixed inset-x-0 top-0 z-20 flex h-14 items-center gap-2 border-b border-surface bg-surface-0 px-4 dark:bg-surface-900"
    >
        <RouterLink
            to="/"
            class="flex items-center gap-2 font-semibold text-link dark:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
        >
            <span class="pi pi-prime" aria-hidden="true"></span>
            <span>SAKAI</span>
        </RouterLink>

        <button
            ref="menuButton"
            type="button"
            class="layout-menu-button layout-topbar-button flex h-10 w-10 items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
            aria-label="Toggle navigation menu"
            aria-controls="layout-sidebar"
            :aria-expanded="menuExpanded"
            @click="emit('toggle-menu')"
        >
            <i class="pi pi-bars" aria-hidden="true"></i>
        </button>

        <span class="hidden text-sm text-muted-color lg:inline">SymfonyVueJS</span>

        <div class="ml-auto flex items-center gap-1">
            <button
                type="button"
                class="layout-topbar-button flex h-10 w-10 items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                aria-label="Dark mode"
                :aria-pressed="darkMode"
                @click="emit('toggle-dark')"
            >
                <i :class="darkMode ? 'pi pi-sun' : 'pi pi-moon'" aria-hidden="true"></i>
            </button>

            <details
                ref="topbarMenu"
                class="relative list-none [&::-webkit-details-marker]:hidden"
            >
                <summary
                    class="layout-topbar-button flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300 [&::-webkit-details-marker]:hidden"
                    aria-label="Open topbar menu"
                >
                    <i class="pi pi-ellipsis-v" aria-hidden="true"></i>
                </summary>
                <nav
                    class="absolute right-0 top-full mt-1 flex w-44 flex-col rounded-md border border-surface bg-surface-0 p-1 shadow-lg dark:bg-surface-900"
                    aria-label="Topbar links"
                >
                    <RouterLink
                        to="/"
                        class="rounded px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        @click="closeTopbarMenu"
                    >
                        Home
                    </RouterLink>
                    <RouterLink
                        to="/documentation"
                        class="rounded px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        @click="closeTopbarMenu"
                    >
                        Documentation
                    </RouterLink>
                </nav>
            </details>
        </div>
    </header>
</template>
