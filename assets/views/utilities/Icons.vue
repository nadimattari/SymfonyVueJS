<script setup>
import { computed, ref } from "vue";

defineOptions({ name: "IconsDemo" });

// Local fixture generated from icon classes shipped in primeicons@8.0.2.
const icons = [
    "home", "search", "user", "users", "file", "folder", "calendar", "clock",
    "check", "check-circle", "exclamation-triangle", "info-circle", "question-circle",
    "star", "heart", "cloud-upload", "image", "chart-bar", "table", "list",
    "bars", "book", "github", "download", "upload", "link", "external-link",
    "lock", "unlock", "eye", "eye-slash", "trash", "plus", "minus", "arrow-right",
    "arrow-left", "chevron-down", "chevron-up",
].map((name) => ({ name, className: `pi-${name}` }));

const query = ref("");
const selected = ref(icons[0].className);

const filtered = computed(() => {
    const term = query.value.trim().toLowerCase();
    if (!term) {
        return icons;
    }
    return icons.filter((icon) => icon.className.includes(term));
});
</script>

<!-- Adapted from upstream Sakai Icons.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/utilities/Icons.vue -->
<template>
    <section class="space-y-4" aria-labelledby="icons-heading">
        <header>
            <h1 id="icons-heading" tabindex="-1" class="text-2xl font-semibold">Icons</h1>
            <p class="mt-1 text-muted-color">
                A local searchable fixture of icon classes shipped with the installed PrimeIcons
                package.
            </p>
        </header>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <label for="icons-search" class="block text-sm font-semibold">Search local icons</label>
            <input
                id="icons-search"
                v-model="query"
                type="search"
                placeholder="Try chart, arrow, or check"
                class="mt-2 min-h-11 w-full max-w-md rounded-md border border-surface bg-transparent px-3 py-2 text-color"
            />
            <p role="status" aria-live="polite" class="mt-2 text-sm text-emerald-800 dark:text-emerald-300">
                Showing {{ filtered.length }} of {{ icons.length }} local icons.
            </p>

            <ul class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                <li v-for="icon in filtered" :key="icon.className">
                    <button
                        type="button"
                        class="flex min-h-20 w-full flex-col items-center justify-center gap-2 rounded-md border border-surface px-2 py-3 text-sm hover:bg-surface-100 dark:hover:bg-surface-800"
                        :aria-pressed="icon.className === selected"
                        @click="selected = icon.className"
                    >
                        <i :class="['pi', icon.className]" class="text-xl" aria-hidden="true"></i>
                        <span class="break-all text-xs">{{ icon.className }}</span>
                    </button>
                </li>
            </ul>
            <p v-if="filtered.length === 0" class="mt-4 text-sm text-muted-color">
                No local icon class matches that search.
            </p>
        </section>
    </section>
</template>
