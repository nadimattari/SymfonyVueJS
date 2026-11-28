<script setup>
import ConfirmDialog from "primevue/confirmdialog";
import Toast from "primevue/toast";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import { ref } from "vue";

defineOptions({ name: "MenuConfirmationDemo" });

const confirm = useConfirm();
const toast = useToast();
const result = ref("No confirmation yet.");

// The dialog is portalled into the persistent target inside <main>. PrimeVue 5's
// Toast has no appendTo prop; the in-page status below remains in the landmark.
function ask() {
    confirm.require({
        header: "Confirm local choice",
        message: "This only changes demo text. Nothing is saved.",
        icon: "pi pi-exclamation-triangle",
        acceptProps: { label: "Confirm", severity: "contrast" },
        rejectProps: { label: "Cancel", severity: "contrast", outlined: true },
        appendTo: "#overlay-target",
        accept: () => {
            result.value = "Choice confirmed. Nothing was saved.";
            toast.add({
                severity: "success",
                summary: "Confirmed",
                detail: "The local choice was accepted.",
                life: 5000,
            });
        },
        reject: () => {
            result.value = "Choice cancelled. Nothing was saved.";
        },
    });
}
</script>

<template>
    <section aria-labelledby="menu-confirmation-heading">
        <h1 id="menu-confirmation-heading" tabindex="-1" class="text-2xl font-semibold">
            Menu — Confirmation
        </h1>
        <p class="mt-1 text-muted-color">
            Open a confirmation dialog that stays inside the main landmark.
        </p>
        <button
            type="button"
            class="mt-3 min-h-11 rounded-md bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900"
            @click="ask"
        >
            Ask for confirmation
        </button>
        <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
            {{ result }}
        </p>

        <Toast position="top-right" />
        <ConfirmDialog />
    </section>
</template>
