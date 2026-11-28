<script setup>
defineProps({
    darkMode: { type: Boolean, required: true },
});

const emit = defineEmits(["toggle-menu", "toggle-dark"]);
</script>

<!-- Sakai topbar ported from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout -->
<template>
    <header
        class="layout-topbar fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-2 border-b border-surface bg-surface-0 px-4 dark:bg-surface-900"
    >
        <RouterLink to="/" class="flex items-center gap-2 font-semibold text-primary">
            <span class="pi pi-prime" aria-hidden="true"></span>
            <span>SAKAI</span>
        </RouterLink>

        <button
            type="button"
            class="layout-menu-button layout-topbar-button flex h-10 w-10 items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800"
            aria-label="Toggle navigation menu"
            aria-controls="layout-sidebar"
            @click="emit('toggle-menu')"
        >
            <i class="pi pi-bars" aria-hidden="true"></i>
        </button>

        <span class="hidden text-sm text-muted-color lg:inline">SymfonyVueJS</span>

        <div class="ml-auto flex items-center gap-1">
            <button
                type="button"
                class="layout-topbar-button flex h-10 w-10 items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                :aria-label="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
                :aria-pressed="darkMode"
                @click="emit('toggle-dark')"
            >
                <i :class="darkMode ? 'pi pi-sun' : 'pi pi-moon'" aria-hidden="true"></i>
            </button>

            <details class="relative list-none [&::-webkit-details-marker]:hidden">
                <summary
                    class="layout-topbar-button flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800 [&::-webkit-details-marker]:hidden"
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
                        class="rounded px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                    >
                        Home
                    </RouterLink>
                    <RouterLink
                        to="/documentation"
                        class="rounded px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                    >
                        Documentation
                    </RouterLink>
                </nav>
            </details>
        </div>
    </header>
</template>
