<script setup>
defineProps({
    compact: { type: Boolean, default: false },
});

const emit = defineEmits(["navigate"]);

// Sakai menu model adapted from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout
const groups = [
    {
        label: "Home",
        items: [
            { label: "Dashboard", icon: "pi pi-fw pi-home", to: "/" },
        ],
    },
    {
        label: "UI Components",
        items: [
            { label: "Form Layout",   icon: "pi pi-fw pi-id-card",            to: "/uikit/formlayout" },
            { label: "Input",         icon: "pi pi-fw pi-check-square",       to: "/uikit/input" },
            { label: "Float Label",   icon: "pi pi-fw pi-bookmark",           to: "/uikit/floatlabel" },
            { label: "Invalid State", icon: "pi pi-fw pi-exclamation-circle", to: "/uikit/invalidstate" },
            { label: "Button",        icon: "pi pi-fw pi-mobile",             to: "/uikit/button" },
            { label: "Table",         icon: "pi pi-fw pi-table",              to: "/uikit/table" },
            { label: "List",          icon: "pi pi-fw pi-list",               to: "/uikit/list" },
            { label: "Tree",          icon: "pi pi-fw pi-share-alt",          to: "/uikit/tree" },
            { label: "Panel",         icon: "pi pi-fw pi-tablet",             to: "/uikit/panel" },
            { label: "Overlay",       icon: "pi pi-fw pi-clone",              to: "/uikit/overlay" },
            { label: "Message",       icon: "pi pi-fw pi-comments",           to: "/uikit/message" },
            { label: "File",          icon: "pi pi-fw pi-cloud-upload",       to: "/uikit/file" },
            { label: "Media",         icon: "pi pi-fw pi-image",              to: "/uikit/media" },
            { label: "Menu",          icon: "pi pi-fw pi-bars",               to: "/uikit/menu" },
            { label: "Charts",        icon: "pi pi-fw pi-chart-bar",          to: "/uikit/charts" },
            { label: "Timeline",      icon: "pi pi-fw pi-calendar",           to: "/pages/timeline" },
            { label: "Misc",          icon: "pi pi-fw pi-th-large",           to: "/uikit/misc" },
            { label: "Icons",         icon: "pi pi-fw pi-star",               to: "/utilities/icons" },
            { label: "Blocks",        icon: "pi pi-fw pi-box",                to: "/blocks" },
        ],
    },
    {
        label: "Pages",
        items: [
            { label: "Landing",   icon: "pi pi-fw pi-compass",            to: "/landing" },
            { label: "Crud",      icon: "pi pi-fw pi-pencil",             to: "/pages/crud" },
            { label: "Not Found", icon: "pi pi-fw pi-exclamation-circle", to: "/pages/notfound" },
            { label: "Empty",     icon: "pi pi-fw pi-circle-off",         to: "/pages/empty" },
        ],
    },
    {
        label: "Get Started",
        items: [
            { label: "Documentation", icon: "pi pi-fw pi-book",   to: "/documentation" },
            { label: "View Source",   icon: "pi pi-fw pi-github", to: "/pages/source" },
        ],
    },
];
</script>

<template>
    <nav class="layout-menu" aria-label="Sakai menu">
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
