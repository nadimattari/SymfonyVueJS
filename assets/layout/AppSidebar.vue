<script setup>
import { nextTick, ref, watch } from "vue";

import AppMenu from "./AppMenu.vue";

const props = defineProps({
    collapsed: { type: Boolean, default: false },
    mobileOpen: { type: Boolean, default: false },
});

const emit = defineEmits(["close"]);
const sidebar = ref(null);

function focusableElements() {
    const selector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

    return Array.from(sidebar.value?.querySelectorAll(selector) ?? []);
}

// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/inert
function onKeydown(event) {
    if (!props.mobileOpen) {
        return;
    }

    if (event.key === "Escape") {
        event.preventDefault();
        emit("close", { restoreFocus: true });
        return;
    }

    if (event.key !== "Tab") {
        return;
    }

    const elements = focusableElements();
    if (elements.length === 0) {
        return;
    }

    const first = elements[0];
    const last = elements[elements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

watch(
    () => props.mobileOpen,
    (open) => {
        if (!open) {
            return;
        }

        nextTick(() => {
            sidebar.value?.querySelector("nav a[href]")?.focus();
        });
    },
);
</script>

<!-- Sakai sidebar ported from https://github.com/nadimattari/symfony-frankenphp/tree/main/assets/layout -->
<template>
    <aside
        id="layout-sidebar"
        ref="sidebar"
        class="layout-sidebar fixed bottom-0 left-0 top-14 z-40 overflow-y-auto border-r border-surface bg-surface-0 p-4 transition-[width] duration-200 motion-reduce:transition-none dark:bg-surface-900"
        :class="[
            mobileOpen ? 'block w-64' : 'hidden lg:block',
            collapsed && !mobileOpen ? 'lg:w-16' : 'lg:w-64',
        ]"
        @keydown="onKeydown"
    >
        <!-- <aside> cannot take role="dialog"; the inner wrapper can. -->
        <div
            :role="mobileOpen ? 'dialog' : undefined"
            :aria-modal="mobileOpen ? 'true' : undefined"
            :aria-label="mobileOpen ? 'Navigation' : undefined"
        >
            <button
                v-if="mobileOpen"
                type="button"
                class="mb-3 flex h-10 w-10 items-center justify-center rounded-md text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                aria-label="Close navigation menu"
                @click="emit('close', { restoreFocus: true })"
            >
                <i class="pi pi-times" aria-hidden="true"></i>
            </button>

            <AppMenu
                :compact="collapsed && !mobileOpen"
                @navigate="emit('close', { restoreFocus: true })"
            />
        </div>
    </aside>
</template>
