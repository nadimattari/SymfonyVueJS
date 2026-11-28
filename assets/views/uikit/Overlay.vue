<script setup>
import Button from "primevue/button";
import ConfirmDialog from "primevue/confirmdialog";
import Dialog from "primevue/dialog";
import { useConfirm } from "primevue/useconfirm";
import { ref } from "vue";

defineOptions({ name: "OverlayDemo" });

const confirm = useConfirm();
const dialogVisible = ref(false);
const result = ref("No demo action yet.");

function ask() {
    confirm.require({
        header: "Confirm demo action",
        message: "Confirm or cancel this local demo. Nothing is saved.",
        icon: "pi pi-exclamation-triangle",
        acceptProps: { label: "Confirm", severity: "contrast" },
        rejectProps: { label: "Cancel", severity: "contrast", outlined: true },
        appendTo: "#overlay-target",
        accept: () => {
            result.value = "Demo action confirmed. No data was changed.";
        },
        reject: () => {
            result.value = "Demo action cancelled. No data was changed.";
        },
    });
}
</script>

<!-- Adapted from upstream Sakai Overlay.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Overlay.vue -->
<template>
    <section class="space-y-4" aria-labelledby="overlay-heading">
        <header>
            <h1 id="overlay-heading" tabindex="-1" class="text-2xl font-semibold">Overlay</h1>
            <p class="mt-1 text-muted-color">
                Dialogs and confirmations stay inside the main landmark so route navigation cannot
                leave stale popups behind.
            </p>
        </header>

        <section
            class="space-y-3 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="overlay-dialog-heading"
        >
            <h2 id="overlay-dialog-heading" class="text-lg font-semibold">Dialog and confirmation</h2>
            <div class="flex flex-wrap gap-2">
                <Button
                    label="Open dialog"
                    icon="pi pi-window-maximize"
                    severity="contrast"
                    @click="dialogVisible = true"
                />
                <Button
                    label="Ask for confirmation"
                    icon="pi pi-question-circle"
                    severity="secondary"
                    @click="ask"
                />
            </div>
            <p role="status" aria-live="polite" class="text-sm text-emerald-800 dark:text-emerald-300">
                {{ result }}
            </p>
        </section>

        <Dialog
            v-model:visible="dialogVisible"
            append-to="#overlay-target"
            modal
            header="Demo dialog"
            class="max-w-lg"
        >
            <p>
                This dialog is appended to the persistent overlay target inside the main landmark.
                Close it to return focus to the trigger.
            </p>
            <template #footer>
                <Button label="Close" severity="contrast" autofocus @click="dialogVisible = false" />
            </template>
        </Dialog>
        <ConfirmDialog />
    </section>
</template>
