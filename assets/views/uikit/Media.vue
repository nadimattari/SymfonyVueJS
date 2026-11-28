<script setup>
import { computed, ref } from "vue";

defineOptions({ name: "MediaDemo" });

// Local generated visuals replace upstream gallery images and CDN requests.
const media = [
    {
        id: "coast",
        label: "Coast",
        description: "Abstract teal gradient representing a coast.",
        icon: "pi pi-cloud",
        gradient: "linear-gradient(135deg, #0f766e 0%, #0ea5e9 100%)",
    },
    {
        id: "forest",
        label: "Forest",
        description: "Abstract green gradient representing a forest.",
        icon: "pi pi-sitemap",
        gradient: "linear-gradient(135deg, #166534 0%, #65a30d 100%)",
    },
    {
        id: "sunset",
        label: "Sunset",
        description: "Abstract amber gradient representing a sunset.",
        icon: "pi pi-sun",
        gradient: "linear-gradient(135deg, #9a3412 0%, #f59e0b 100%)",
    },
    {
        id: "night",
        label: "Night",
        description: "Abstract indigo gradient representing a night sky.",
        icon: "pi pi-moon",
        gradient: "linear-gradient(135deg, #1e1b4b 0%, #6366f1 100%)",
    },
    {
        id: "paper",
        label: "Paper",
        description: "Abstract slate gradient representing paper texture.",
        icon: "pi pi-file",
        gradient: "linear-gradient(135deg, #334155 0%, #94a3b8 100%)",
    },
    {
        id: "bloom",
        label: "Bloom",
        description: "Abstract rose gradient representing a bloom.",
        icon: "pi pi-heart",
        gradient: "linear-gradient(135deg, #9d174d 0%, #fb7185 100%)",
    },
];

const selectedId = ref(media[0].id);
const selected = computed(() => media.find((item) => item.id === selectedId.value));
</script>

<!-- Adapted from upstream Sakai Media.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Media.vue -->
<template>
    <section class="space-y-4" aria-labelledby="media-heading">
        <header>
            <h1 id="media-heading" tabindex="-1" class="text-2xl font-semibold">Media</h1>
            <p class="mt-1 text-muted-color">
                A self-contained gallery of generated visuals. Every tile is named and no image is
                fetched from a CDN.
            </p>
        </header>

        <section
            class="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
            aria-labelledby="media-featured-heading"
        >
            <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
                <h2 id="media-featured-heading" class="text-lg font-semibold">Selected visual</h2>
                <div
                    class="mt-3 flex min-h-64 items-center justify-center rounded-xl text-white shadow-sm"
                    role="img"
                    :aria-label="selected.description"
                    :style="{ background: selected.gradient }"
                >
                    <i :class="selected.icon" class="text-6xl" aria-hidden="true"></i>
                </div>
                <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
                    Showing {{ selected.label }}. Selection stays on this page.
                </p>
            </div>

            <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
                <h2 id="media-choices-heading" class="text-lg font-semibold">Choose a visual</h2>
                <ul class="mt-3 grid grid-cols-2 gap-2" aria-labelledby="media-choices-heading">
                    <li v-for="item in media" :key="item.id">
                        <button
                            type="button"
                            class="flex w-full min-h-12 items-center gap-2 rounded-md border border-surface px-3 py-2 text-left text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                            :aria-pressed="item.id === selectedId"
                            @click="selectedId = item.id"
                        >
                            <span
                                class="flex size-7 shrink-0 items-center justify-center rounded text-white"
                                :style="{ background: item.gradient }"
                                aria-hidden="true"
                            >
                                <i :class="item.icon" class="text-xs"></i>
                            </span>
                            <span>{{ item.label }}</span>
                        </button>
                    </li>
                </ul>
            </div>
        </section>
    </section>
</template>
