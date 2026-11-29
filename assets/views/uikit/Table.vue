<script setup>
import { FilterMatchMode, FilterOperator } from "@primevue/core/api";
// PrimeVue 5 exposes the filter helpers at @primevue/core/api in this version;
// https://primevue.dev/llms/components/datatable.md shows the newer primevue/api path.
import Button from "primevue/button";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import InputText from "primevue/inputtext";
import Select from "primevue/select";
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Inline fixtures replace upstream CustomerService data and /demo/images assets.
defineOptions({ name: "TableDemo" });

const customers = ref([
    { id: 1000, name: "Amy Elsner", country: { name: "Germany", code: "DE" }, representative: "Amy Elsner", date: new Date(2026, 0, 12), balance: 1520, status: "qualified", activity: 82 },
    { id: 1001, name: "Anna Fali", country: { name: "France", code: "FR" }, representative: "Anna Fali", date: new Date(2026, 1, 3), balance: 2800, status: "new", activity: 45 },
    { id: 1002, name: "Asiya Javayant", country: { name: "India", code: "IN" }, representative: "Asiya Javayant", date: new Date(2026, 1, 21), balance: 940, status: "negotiation", activity: 61 },
    { id: 1003, name: "Bernardo Dominic", country: { name: "Brazil", code: "BR" }, representative: "Bernardo Dominic", date: new Date(2026, 2, 8), balance: 3120, status: "unqualified", activity: 27 },
    { id: 1004, name: "Elwin Sharvill", country: { name: "United States", code: "US" }, representative: "Elwin Sharvill", date: new Date(2026, 2, 19), balance: 1780, status: "proposal", activity: 74 },
    { id: 1005, name: "Ioni Bowcher", country: { name: "Japan", code: "JP" }, representative: "Ioni Bowcher", date: new Date(2026, 3, 2), balance: 4200, status: "renewal", activity: 93 },
    { id: 1006, name: "Ivan Magalhaes", country: { name: "Portugal", code: "PT" }, representative: "Ivan Magalhaes", date: new Date(2026, 3, 17), balance: 660, status: "qualified", activity: 38 },
    { id: 1007, name: "Stephen Shaw", country: { name: "United Kingdom", code: "GB" }, representative: "Stephen Shaw", date: new Date(2026, 4, 5), balance: 2340, status: "new", activity: 56 },
]);
const representatives = customers.value.map((customer) => customer.representative);
const statuses = ["unqualified", "qualified", "new", "negotiation", "renewal", "proposal"];
const selectedCustomer = ref(null);
const expandedRows = ref({});
const statusMessage = ref("");
const dataTable = ref(null);
const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormatter = new Intl.DateTimeFormat("en-US", { day: "2-digit", month: "short", year: "numeric" });

function initFilters() {
    return {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        "country.name": { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        representative: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
        balance: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        activity: { value: [0, 100], matchMode: FilterMatchMode.BETWEEN },
    };
}
const filters = ref(initFilters());

let clearingFilters = false;
let openFilterDialogs = 0;
let inertFilterBackgrounds = [];
let filterTrigger = null;
let filterDialogObserver = null;

function clearFilters() {
    clearingFilters = true;
    filters.value = initFilters();
    statusMessage.value = "Filters cleared.";
}

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

function formatDate(value) {
    return dateFormatter.format(value);
}

// PrimeVue portals the filter menu to BODY. Mark each background subtree inert
// except the path to #overlay-target, so Select dropdowns opened from inside the
// filter dialog remain interactive.
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/inert
function markFilterBackgroundInert() {
    const root = document.querySelector(".layout-wrapper");
    const target = document.getElementById("overlay-target");
    const marked = [];

    if (!root || !target || !root.contains(target)) {
        return marked;
    }

    function visit(parent) {
        for (const child of parent.children) {
            if (child.contains(target)) {
                visit(child);
            } else if (!child.hasAttribute("inert")) {
                child.setAttribute("inert", "");
                marked.push(child);
            }
        }
    }

    visit(root);
    return marked;
}

// PrimeVue 5.0.5 DataTable overrides the BaseComponent lifecycle methods that
// expose PT hooks, so watch the BODY portal directly instead.
function syncFilterDialogs() {
    const overlays = [...document.querySelectorAll(".p-datatable-filter-overlay[role='dialog']")];

    if (overlays.length === 0) {
        releaseFilterDialogs();
        return;
    }

    if (openFilterDialogs === 0) {
        const overlay = overlays[0];
        const trigger = document.querySelector(`[aria-controls="${overlay.id}"]`);
        filterTrigger = trigger instanceof HTMLElement ? trigger : null;
        inertFilterBackgrounds = markFilterBackgroundInert();
        overlay.$focustrap?.autoFocus();
    }
    openFilterDialogs = overlays.length;
}

function releaseFilterDialogs() {
    if (openFilterDialogs === 0) {
        return;
    }
    openFilterDialogs = 0;

    for (const node of inertFilterBackgrounds) {
        node.removeAttribute("inert");
    }
    inertFilterBackgrounds = [];

    const trigger = filterTrigger;
    filterTrigger = null;
    requestAnimationFrame(() => trigger?.focus());
}

onMounted(() => {
    filterDialogObserver = new MutationObserver(syncFilterDialogs);
    filterDialogObserver.observe(document.body, { childList: true });
});
onBeforeUnmount(() => {
    filterDialogObserver?.disconnect();
    releaseFilterDialogs();
});

// Use the DataTable's own filtered total: the DOM shows only the current page
// and adds expansion rows, neither of which is the count users need announced.
watch(
    filters,
    async () => {
        await nextTick();
        if (clearingFilters) {
            clearingFilters = false;
            return;
        }
        const total = dataTable.value?.totalRecordsLength ?? 0;
        statusMessage.value = total === 0
            ? "No customers match the current filters."
            : `${total} ${total === 1 ? "customer matches" : "customers match"} the current filters.`;
    },
    { deep: true },
);

// Column PT keeps filter overlay buttons inside the app's AA-safe palette and
// gives each dialog and trigger a unique accessible name.
function filterPt(label) {
    return {
        pcColumnFilterButton: { "aria-label": `Filter by ${label}`, "aria-haspopup": "dialog" },
        filterOverlay: { "aria-label": `Filter by ${label}` },
        pcFilterClearButton: { root: { class: "!text-emerald-800 dark:!text-emerald-200" } },
        pcFilterApplyButton: { root: { class: "!bg-emerald-700 !text-white" } },
    };
}

// One rule per column keeps the filter popover compact and avoids ambiguous
// operator controls in this simplified demo.
const filterColumnAttrs = {
    showFilterOperator: false,
    showFilterMatchModes: false,
    maxConstraints: 1,
    showAddButton: false,
};

function dateInputValue(value) {
    if (!(value instanceof Date)) {
        return "";
    }
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${value.getFullYear()}-${month}-${day}`;
}

function parseLocalDate(value) {
    if (!value) {
        return null;
    }
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function statusClass(status) {
    const classes = {
        unqualified: "bg-red-700 text-white",
        qualified: "bg-green-800 text-white",
        new: "bg-sky-800 text-white",
        negotiation: "bg-amber-800 text-white",
        renewal: "bg-purple-800 text-white",
        proposal: "bg-emerald-800 text-white",
    };
    return classes[status] ?? "bg-surface-200 text-surface-900 dark:bg-surface-700 dark:text-surface-0";
}

function toggleRow(rowData, rowTogglerCallback) {
    const wasExpanded = Boolean(expandedRows.value[rowData.id]);
    rowTogglerCallback();
    statusMessage.value = wasExpanded ? `Collapsed ${rowData.name}.` : `Expanded ${rowData.name}.`;
}

function expandAll() {
    expandedRows.value = Object.fromEntries(customers.value.map((customer) => [customer.id, true]));
    statusMessage.value = "All customer rows expanded.";
}

function collapseAll() {
    expandedRows.value = {};
    statusMessage.value = "All customer rows collapsed.";
}

function onRowSelect(event) {
    statusMessage.value = `Selected ${event.data.name}.`;
}
</script>

<template>
    <section class="space-y-4" aria-labelledby="table-heading">
        <header>
            <h1 id="table-heading" tabindex="-1" class="text-2xl font-semibold">Table</h1>
            <p class="mt-1 text-muted-color">
                Filter, sort, select, and expand customer records. All rows come from local demo fixtures.
            </p>
        </header>

        <p role="note" class="rounded-border border border-surface bg-surface-0 p-3 text-sm text-muted-color dark:bg-surface-900">
            Column filters use PrimeVue's menu UI; the global filter searches name, country, agent, and status.
        </p>

        <div class="flex flex-wrap items-end gap-3">
            <div class="min-w-56 flex-1">
                <label for="table-global-filter" class="mb-1 block text-sm font-medium">Filter customers</label>
                <InputText id="table-global-filter" v-model="filters.global.value" type="search" placeholder="Search customers" class="w-full" />
            </div>
            <Button type="button" label="Clear filters" icon="pi pi-filter-slash" class="!bg-emerald-700 !text-white" @click="clearFilters" />
            <Button type="button" label="Expand all rows" class="!bg-emerald-700 !text-white" @click="expandAll" />
            <Button type="button" label="Collapse all rows" class="!bg-emerald-700 !text-white" @click="collapseAll" />
        </div>

        <p id="table-status" class="min-h-5 text-sm text-emerald-800 dark:text-emerald-200" role="status">
            {{ statusMessage }}
        </p>

        <div class="overflow-x-auto rounded-border border border-surface" role="region" aria-label="Customer table" tabindex="0">
            <DataTable
                ref="dataTable"
                v-model:filters="filters"
                v-model:selection="selectedCustomer"
                v-model:expanded-rows="expandedRows"
                :value="customers"
                :rows="5"
                :rows-per-page-options="[5, 10]"
                :global-filter-fields="['name', 'country.name', 'representative', 'status']"
                data-key="id"
                filter-display="menu"
                paginator
                striped-rows
                selection-mode="single"
                table-style="min-width: 48rem"
                @row-select="onRowSelect"
            >
                <template #empty>No customers match the current filters.</template>
                <Column header="Details" style="width: 9rem">
                    <template #body="{ data, rowTogglerCallback }">
                        <Button
                            type="button"
                            :label="expandedRows[data.id] ? `Hide ${data.name}` : `Show ${data.name}`"
                            :icon="expandedRows[data.id] ? 'pi pi-chevron-up' : 'pi pi-chevron-right'"
                            variant="text"
                            class="!text-emerald-800 dark:!text-emerald-200"
                            :aria-expanded="Boolean(expandedRows[data.id])"
                            @click="toggleRow(data, rowTogglerCallback)"
                        />
                    </template>
                </Column>
                <Column field="name" header="Name" sortable filter-field="name" :pt="filterPt('name')" v-bind="filterColumnAttrs" style="min-width: 12rem">
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText
                            aria-label="Filter by name value"
                            :model-value="filterModel.value ?? ''"
                            type="text"
                            placeholder="Starts with"
                            class="w-full"
                            @update:model-value="value => { filterModel.value = value || null; filterCallback(); }"
                        />
                    </template>
                </Column>
                <Column header="Country" sortable filter-field="country.name" :pt="filterPt('country')" v-bind="filterColumnAttrs" style="min-width: 11rem">
                    <template #body="{ data }">{{ data.country.name }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText
                            aria-label="Filter by country value"
                            :model-value="filterModel.value ?? ''"
                            type="text"
                            placeholder="Starts with"
                            class="w-full"
                            @update:model-value="value => { filterModel.value = value || null; filterCallback(); }"
                        />
                    </template>
                </Column>
                <Column header="Agent" filter-field="representative" :pt="filterPt('agent')" v-bind="filterColumnAttrs" style="min-width: 12rem">
                    <template #body="{ data }">{{ data.representative }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <Select
                            v-model="filterModel.value"
                            :options="representatives"
                            aria-label="Filter by agent value"
                            placeholder="Any agent"
                            show-clear
                            append-to="#overlay-target"
                            :pt="{ list: { 'aria-label': 'Filter by agent value' } }"
                            class="w-full"
                            @change="filterCallback()"
                        />
                    </template>
                </Column>
                <Column header="Date" data-type="date" sortable filter-field="date" :pt="filterPt('date')" v-bind="filterColumnAttrs" style="min-width: 11rem">
                    <template #body="{ data }">{{ formatDate(data.date) }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText
                            aria-label="Filter by date"
                            :model-value="dateInputValue(filterModel.value)"
                            type="date"
                            class="w-full"
                            @update:model-value="value => { filterModel.value = parseLocalDate(value); filterCallback(); }"
                        />
                    </template>
                </Column>
                <Column header="Balance" data-type="numeric" sortable filter-field="balance" :pt="filterPt('balance')" v-bind="filterColumnAttrs" style="min-width: 10rem">
                    <template #body="{ data }">{{ formatCurrency(data.balance) }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText
                            aria-label="Filter by balance value"
                            :model-value="filterModel.value ?? ''"
                            type="number"
                            min="0"
                            placeholder="Exact amount"
                            class="w-full"
                            @update:model-value="value => { filterModel.value = value === '' ? null : Number(value); filterCallback(); }"
                        />
                    </template>
                </Column>
                <Column header="Status" filter-field="status" :pt="filterPt('status')" v-bind="filterColumnAttrs" style="min-width: 10rem">
                    <template #body="{ data }">
                        <span class="inline-flex rounded px-2 py-1 text-xs font-semibold capitalize" :class="statusClass(data.status)">
                            {{ data.status }}
                        </span>
                    </template>
                    <template #filter="{ filterModel, filterCallback }">
                        <Select
                            v-model="filterModel.value"
                            :options="statuses"
                            aria-label="Filter by status value"
                            placeholder="Any status"
                            show-clear
                            append-to="#overlay-target"
                            :pt="{ list: { 'aria-label': 'Filter by status value' } }"
                            class="w-full"
                            @change="filterCallback()"
                        />
                    </template>
                </Column>
                <Column header="Activity" data-type="numeric" filter-field="activity" :pt="filterPt('activity')" v-bind="filterColumnAttrs" style="min-width: 10rem">
                    <template #body="{ data }">
                        <span>{{ data.activity }}%</span>
                        <div class="mt-1 h-1.5 w-full rounded bg-surface-200 dark:bg-surface-700" aria-hidden="true">
                            <div class="h-1.5 rounded bg-emerald-700" :style="{ width: `${data.activity}%` }"></div>
                        </div>
                    </template>
                    <template #filter="{ filterModel, filterCallback }">
                        <div class="flex items-center gap-2">
                            <InputText
                                aria-label="Minimum activity"
                                :model-value="filterModel.value?.[0] ?? ''"
                                type="number"
                                class="w-full"
                                @update:model-value="value => { const range = Array.isArray(filterModel.value) ? filterModel.value : [0, 100]; filterModel.matchMode = FilterMatchMode.BETWEEN; filterModel.value = [value === '' ? 0 : Number(value), range[1]]; filterCallback(); }"
                            />
                            <span>to</span>
                            <InputText
                                aria-label="Maximum activity"
                                :model-value="filterModel.value?.[1] ?? ''"
                                type="number"
                                class="w-full"
                                @update:model-value="value => { const range = Array.isArray(filterModel.value) ? filterModel.value : [0, 100]; filterModel.matchMode = FilterMatchMode.BETWEEN; filterModel.value = [range[0], value === '' ? 100 : Number(value)]; filterCallback(); }"
                            />
                        </div>
                    </template>
                </Column>
                <template #expansion="{ data }">
                    <div class="flex flex-wrap gap-x-8 gap-y-2 bg-surface-50 p-4 text-sm dark:bg-surface-900">
                        <p><span class="font-medium">Customer:</span> {{ data.name }}</p>
                        <p><span class="font-medium">Representative:</span> {{ data.representative }}</p>
                        <p><span class="font-medium">Country:</span> {{ data.country.name }}</p>
                        <p><span class="font-medium">Balance:</span> {{ formatCurrency(data.balance) }}</p>
                    </div>
                </template>
            </DataTable>
        </div>
        <p class="text-sm text-muted-color">Available statuses: {{ statuses.join(", ") }}.</p>
    </section>
</template>
