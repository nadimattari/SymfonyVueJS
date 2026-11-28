<script setup>
import Button from "primevue/button";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import { ref } from "vue";

defineOptions({ name: "MessagesDemo" });

// Toast portals to its own container in the body; this PrimeVue component has no
// appendTo prop. The visible result below stays in the main landmark for feedback.
const toast = useToast();
const latest = ref("No message sent yet.");

const severities = [
    { value: "success", label: "Success" },
    { value: "info", label: "Info" },
    { value: "warn", label: "Warning" },
    { value: "error", label: "Error" },
];

// Aura's default severity buttons are below 4.5:1 on light surfaces in this build.
const buttonClasses = {
    success: "!bg-green-800 !text-white",
    info: "!bg-sky-900 !text-white",
    warn: "!bg-amber-800 !text-white",
    error: "!bg-red-700 !text-white",
};

function show(severity, label) {
    toast.add({
        severity,
        summary: `${label} message`,
        detail: "Local demo feedback. No data was submitted.",
        life: 5000,
    });
    latest.value = `${label} message shown.`;
}
</script>

<!-- Adapted from upstream Sakai Messages.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Messages.vue -->
<template>
    <section class="space-y-4" aria-labelledby="messages-heading">
        <header>
            <h1 id="messages-heading" tabindex="-1" class="text-2xl font-semibold">Messages</h1>
            <p class="mt-1 text-muted-color">
                Toast messages announce local feedback. Each severity keeps a visible result in
                the page.
            </p>
        </header>

        <Toast position="top-right" />

        <section
            class="space-y-3 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="messages-severities-heading"
        >
            <h2 id="messages-severities-heading" class="text-lg font-semibold">Severities</h2>
            <div class="flex flex-wrap gap-2">
                <Button
                    v-for="item in severities"
                    :key="item.value"
                    :label="item.label"
                    :class="buttonClasses[item.value]"
                    @click="show(item.value, item.label)"
                />
            </div>
            <p role="status" aria-live="polite" class="text-sm text-emerald-800 dark:text-emerald-300">
                {{ latest }}
            </p>
        </section>
    </section>
</template>
