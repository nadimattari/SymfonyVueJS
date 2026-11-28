<script setup>
import { ref } from "vue";

defineOptions({ name: "MenuPersonalDemo" });

const actions = [
    { label: "Profile", description: "Open the local profile panel." },
    { label: "Preferences", description: "Open the local preferences panel." },
    { label: "Sign out", description: "End the local demo session." },
];
const result = ref("No personal menu action yet.");
</script>

<template>
    <section aria-labelledby="menu-personal-heading">
        <h1 id="menu-personal-heading" tabindex="-1" class="text-2xl font-semibold">Menu — Personal</h1>
        <p class="mt-1 text-muted-color">
            A local account menu fixture. Actions only update the status below.
        </p>
        <ul class="mt-3 space-y-2">
            <li v-for="action in actions" :key="action.label">
                <button
                    type="button"
                    class="min-h-11 w-full rounded-md border border-surface px-3 py-2 text-left text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                    @click="result = `${action.label}: ${action.description}`"
                >
                    <span class="font-semibold">{{ action.label }}</span>
                    <span class="mt-1 block text-muted-color">{{ action.description }}</span>
                </button>
            </li>
        </ul>
        <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
            {{ result }}
        </p>
    </section>
</template>
