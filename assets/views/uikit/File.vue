<script setup>
import Button from "primevue/button";
import FileUpload from "primevue/fileupload";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import { ref } from "vue";

defineOptions({ name: "FileDemo" });

// Toast portals to its own container in the body; PrimeVue 5 has no appendTo prop.
// The visible status message below stays inside the main landmark.
const toast = useToast();
const selectedFiles = ref([]);
const latest = ref("No file selected yet.");

function onSelect(event) {
    const files = Array.from(event.files ?? []);
    if (files.length === 0) {
        return;
    }

    selectedFiles.value = files.map((file) => ({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
    }));
    latest.value = `${files.length} local file${files.length === 1 ? "" : "s"} selected. Nothing was uploaded.`;

    toast.add({
        severity: "info",
        summary: "Local selection",
        detail: latest.value,
        life: 5000,
    });
}

function clear() {
    selectedFiles.value = [];
    latest.value = "Selection cleared. Nothing was uploaded.";
}
</script>

<!-- Adapted from upstream Sakai File.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/File.vue -->
<template>
    <section class="space-y-4" aria-labelledby="file-heading">
        <header>
            <h1 id="file-heading" tabindex="-1" class="text-2xl font-semibold">File</h1>
            <p class="mt-1 text-muted-color">
                Select local files to preview names and sizes. No request is made and no file is
                stored.
            </p>
        </header>

        <Toast position="top-right" />

        <section
            class="space-y-3 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="file-picker-heading"
        >
            <h2 id="file-picker-heading" class="text-lg font-semibold">Local picker</h2>
            <FileUpload
                mode="basic"
                name="demo[]"
                custom-upload
                auto
                multiple
                accept=".txt,.csv,.json,.png,.jpg,.jpeg"
                :max-file-size="1000000"
                choose-label="Choose local files"
                choose-icon="pi pi-upload"
                :choose-button-props="{ severity: 'contrast' }"
                @uploader="onSelect"
            />
            <p role="status" aria-live="polite" class="text-sm text-emerald-800 dark:text-emerald-300">
                {{ latest }}
            </p>

            <div v-if="selectedFiles.length" class="space-y-2">
                <h3 class="text-base font-semibold">Selected files</h3>
                <ul class="list-disc space-y-1 pl-5 text-sm">
                    <li v-for="file in selectedFiles" :key="file.name">
                        {{ file.name }} <span class="text-muted-color">({{ file.size }})</span>
                    </li>
                </ul>
                <Button label="Clear selection" severity="secondary" outlined @click="clear" />
            </div>
        </section>
    </section>
</template>
