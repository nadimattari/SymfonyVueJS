<script setup>
import { ref } from "vue";

defineOptions({ name: "BlocksDemo" });

// Local BlockViewer-style fixtures. Snippets are starter examples, not upstream code.
const blocks = [
    {
        id: "card",
        title: "Card block",
        icon: "pi pi-id-card",
        description: "A surface with a heading, copy, and a local action.",
        snippet: '<section aria-labelledby="card-title">\n  <h2 id="card-title">Card block</h2>\n  <p>Local fixture content.</p>\n</section>',
    },
    {
        id: "split",
        title: "Split block",
        icon: "pi pi-table",
        description: "Two responsive columns with decorative icons.",
        snippet: '<div class="grid gap-4 md:grid-cols-2">\n  <div>First column</div>\n  <div>Second column</div>\n</div>',
    },
    {
        id: "notice",
        title: "Notice block",
        icon: "pi pi-exclamation-triangle",
        description: "A named status region for short feedback.",
        snippet: '<p role="status" aria-live="polite">\n  Local feedback appears here.\n</p>',
    },
];
const selectedId = ref("card");
</script>

<!-- Adapted from upstream Sakai Blocks.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/utilities/Blocks.vue -->
<template>
    <section class="space-y-4" aria-labelledby="blocks-heading">
        <header>
            <h1 id="blocks-heading" tabindex="-1" class="text-2xl font-semibold">Blocks</h1>
            <p class="mt-1 text-muted-color">
                Small, self-contained layout blocks. Snippets are local examples with no network
                data or copied images.
            </p>
        </header>

        <ul class="grid gap-3 md:grid-cols-3" aria-label="Available blocks">
            <li v-for="block in blocks" :key="block.id">
                <button
                    type="button"
                    class="h-full min-h-36 w-full rounded-border border border-surface bg-surface-0 p-4 text-left hover:bg-surface-50 dark:bg-surface-900 dark:hover:bg-surface-800"
                    :aria-pressed="block.id === selectedId"
                    @click="selectedId = block.id"
                >
                    <i :class="block.icon" class="text-xl text-emerald-700 dark:text-emerald-400" aria-hidden="true"></i>
                    <span class="mt-2 block font-semibold">{{ block.title }}</span>
                    <span class="mt-1 block text-sm text-muted-color">{{ block.description }}</span>
                </button>
            </li>
        </ul>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="blocks-snippet-heading"
        >
            <h2 id="blocks-snippet-heading" class="text-lg font-semibold">Local snippet</h2>
            <pre class="mt-3 overflow-x-auto rounded-md bg-surface-100 p-3 text-sm dark:bg-surface-800"><code>{{ blocks.find((block) => block.id === selectedId).snippet }}</code></pre>
            <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
                Viewing the {{ blocks.find((block) => block.id === selectedId).title }} snippet.
            </p>
        </section>
    </section>
</template>
