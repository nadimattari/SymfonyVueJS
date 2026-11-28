<script setup>
defineOptions({ name: "MenuDemo" });

// Nested routes are rendered by the parent view:
// https://router.vuejs.org/guide/essentials/nested-routes.html
const links = [
    { to: "/uikit/menu", label: "Personal" },
    { to: "/uikit/menu/seat", label: "Seat" },
    { to: "/uikit/menu/payment", label: "Payment" },
    { to: "/uikit/menu/confirmation", label: "Confirmation" },
];
</script>

<!-- Adapted from upstream Sakai Menu.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Menu.vue -->
<template>
    <section class="space-y-4" aria-labelledby="menu-parent-heading">
        <header>
            <h2 id="menu-parent-heading" class="text-xl font-semibold">Menu demos</h2>
            <p class="mt-1 text-muted-color">
                Each child keeps this parent view visible while it changes the nested content.
            </p>
        </header>

        <nav aria-label="Menu demos">
            <ul class="flex flex-wrap gap-2">
                <li v-for="link in links" :key="link.to">
                    <RouterLink
                        :to="link.to"
                        class="block min-h-10 rounded-md border border-surface px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                        active-class="bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                        {{ link.label }}
                    </RouterLink>
                </li>
            </ul>
        </nav>

        <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <RouterView />
        </div>
    </section>
</template>
