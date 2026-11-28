<script setup>
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import InputText from "primevue/inputtext";
import { computed, ref } from "vue";

// PrimeVue 5's plugin is configuration-only; components are imported individually.
// https://primevue.org/vite/#verify

const props = defineProps({
    demos: { type: Array, required: true },
    busy: { type: Boolean, default: false },
    selectedId: { type: Number, default: null },
});

const emit = defineEmits(["select"]);
const query = ref("");

const filteredDemos = computed(() => {
    const needle = query.value.trim().toLowerCase();

    if (!needle) {
        return props.demos;
    }

    return props.demos.filter((demo) =>
        [
            String(demo.id),
            demo.name,
            demo.description,
            demo.active ? "active" : "inactive",
        ].some((value) => value.toLowerCase().includes(needle)),
    );
});

function statusLabel(active) {
    return active ? "Active" : "Inactive";
}
</script>

<!-- PrimeVue 5 DataTable: https://primevue.org/datatable/#basic and https://primevue.org/datatable/#accessibility -->
<template>
    <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="demo-table-heading">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h2 id="demo-table-heading" class="text-lg font-semibold">Manage demos</h2>
                <p class="text-sm text-muted-color">Select a row to load its item endpoint.</p>
            </div>
            <div class="w-full sm:w-72">
                <label for="demo-search" class="mb-1 block text-sm font-medium text-color">Search demos</label>
                <InputText
                    id="demo-search"
                    v-model="query"
                    class="w-full"
                    placeholder="ID, name, description or status"
                />
            </div>
        </div>

        <div class="mt-4" :aria-busy="busy">
            <DataTable
                :value="filteredDemos"
                data-key="id"
                :loading="busy"
                :table-props="{ 'aria-label': 'Demo records' }"
            >
                <template #empty>
                    <p class="p-4 text-center text-muted-color">No demos match the current search.</p>
                </template>

                <Column field="id" header="ID" :sortable="true" />
                <Column field="name" header="Name" :sortable="true" />
                <Column field="description" header="Description" />
                <Column header="Status">
                    <template #body="{ data }">
                        <span class="inline-flex items-center gap-2">
                            <i
                                class="pi"
                                :class="data.active ? 'pi-check-circle' : 'pi-minus-circle'"
                                aria-hidden="true"
                            ></i>
                            {{ statusLabel(data.active) }}
                        </span>
                    </template>
                </Column>
                <Column header="Actions">
                    <template #body="{ data }">
                        <button
                            type="button"
                            class="rounded border border-surface px-3 py-1 text-sm font-medium text-link hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                            :aria-label="selectedId === data.id ? `Selected demo ${data.id}` : `View demo ${data.id}`"
                            :aria-current="selectedId === data.id ? 'true' : null"
                            @click="emit('select', data.id)"
                        >
                            {{ selectedId === data.id ? "Selected" : "View" }}
                        </button>
                    </template>
                </Column>
            </DataTable>
        </div>
    </section>
</template>
