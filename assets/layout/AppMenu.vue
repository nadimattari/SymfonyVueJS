<script setup>
defineProps({
    compact: { type: Boolean, default: false },
});

const emit = defineEmits(["navigate"]);

const groups = [
    {
        label: "Home",
        items: [
            { label: "Dashboard", icon: "pi pi-fw pi-home", to: "/" },
        ],
    },
];
</script>

<template>
    <nav class="layout-menu" aria-label="SymfonyVueJS main menu">
        <ul class="m-0 list-none p-0">
            <li v-for="(group, index) in groups" :key="group.label" class="mb-4">
                <h2
                    v-if="!compact"
                    :id="`menu-group-${index}`"
                    class="layout-menuitem-root-text mb-1 text-xs font-semibold uppercase tracking-wide text-muted-color"
                >
                    {{ group.label }}
                </h2>
                <ul
                    class="m-0 list-none p-0"
                    :aria-labelledby="compact ? undefined : `menu-group-${index}`"
                >
                    <li v-for="item in group.items" :key="item.to" class="mb-1">
                        <!-- RouterLink active classes: https://router.vuejs.org/guide/essentials/active-links.html -->
                        <RouterLink
                            :to="item.to"
                            class="layout-menuitem flex items-center gap-3 rounded-md px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                            active-class="text-link dark:text-emerald-400"
                            exact-active-class="active-route bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                            :aria-label="compact ? item.label : undefined"
                            :title="compact ? item.label : undefined"
                            @click="emit('navigate')"
                        >
                            <i :class="item.icon" class="layout-menuitem-icon" aria-hidden="true"></i>
                            <span v-if="!compact" class="layout-menuitem-text">{{ item.label }}</span>
                        </RouterLink>
                    </li>
                </ul>
            </li>
        </ul>
    </nav>
</template>
