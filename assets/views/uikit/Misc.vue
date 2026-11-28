<script setup>
import { ref } from "vue";

defineOptions({ name: "MiscDemo" });

const people = [
    { initials: "AM", name: "Ada Morgan", role: "Local fixture", icon: "pi pi-user" },
    { initials: "JL", name: "Jules Lane", role: "Local fixture", icon: "pi pi-users" },
    { initials: "SK", name: "Sam Kim", role: "Local fixture", icon: "pi pi-id-card" },
];
const tags = ["Draft", "Reviewed", "Published"];
const selectedTag = ref("Draft");
</script>

<!-- Adapted from upstream Sakai Misc.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Misc.vue -->
<template>
    <section class="space-y-4" aria-labelledby="misc-heading">
        <header>
            <h1 id="misc-heading" tabindex="-1" class="text-2xl font-semibold">Misc</h1>
            <p class="mt-1 text-muted-color">
                Small local UI fixtures: initials-based avatars, text tags, and status feedback.
            </p>
        </header>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="misc-avatars-heading"
        >
            <h2 id="misc-avatars-heading" class="text-lg font-semibold">Avatars</h2>
            <ul class="mt-3 grid gap-3 sm:grid-cols-3">
                <li
                    v-for="person in people"
                    :key="person.initials"
                    class="flex items-center gap-3 rounded-md border border-surface p-3"
                >
                    <span
                        class="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-sm font-semibold text-white"
                        aria-hidden="true"
                    >
                        {{ person.initials }}
                    </span>
                    <span>
                        <span class="block text-sm font-semibold">{{ person.name }}</span>
                        <span class="block text-sm text-muted-color">
                            <i :class="person.icon" aria-hidden="true"></i> {{ person.role }}
                        </span>
                    </span>
                </li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="misc-tags-heading"
        >
            <h2 id="misc-tags-heading" class="text-lg font-semibold">Tags</h2>
            <ul class="mt-3 flex flex-wrap gap-2">
                <li v-for="tag in tags" :key="tag">
                    <button
                        type="button"
                        class="min-h-10 rounded-full border border-surface px-3 py-1 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                        :aria-pressed="tag === selectedTag"
                        @click="selectedTag = tag"
                    >
                        {{ tag }}
                    </button>
                </li>
            </ul>
            <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
                {{ selectedTag }} is the local selection. Nothing was saved.
            </p>
        </section>
    </section>
</template>
