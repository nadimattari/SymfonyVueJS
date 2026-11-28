<script setup>
import Button from "primevue/button";
import DataView from "primevue/dataview";
import Select from "primevue/select";
import SelectButton from "primevue/selectbutton";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Inline fixtures replace upstream ProductService data and /demo/images assets.
defineOptions({ name: "ListDemo" });

const products = ref([
    { id: 1, name: "Bamboo Wireless Earbuds", category: "Audio", price: 89, rating: 4, inventoryStatus: "INSTOCK", icon: "pi pi-headphones" },
    { id: 2, name: "Smart Desk Lamp", category: "Home", price: 64, rating: 5, inventoryStatus: "LOWSTOCK", icon: "pi pi-lightbulb" },
    { id: 3, name: "Compact Laptop Stand", category: "Office", price: 48, rating: 4, inventoryStatus: "INSTOCK", icon: "pi pi-laptop" },
    { id: 4, name: "Travel Phone Charger", category: "Accessories", price: 29, rating: 3, inventoryStatus: "OUTOFSTOCK", icon: "pi pi-mobile" },
    { id: 5, name: "Pocket Camera", category: "Photography", price: 210, rating: 5, inventoryStatus: "INSTOCK", icon: "pi pi-camera" },
    { id: 6, name: "Reading Tablet", category: "Devices", price: 179, rating: 4, inventoryStatus: "LOWSTOCK", icon: "pi pi-tablet" },
    { id: 7, name: "Canvas Weekend Bag", category: "Travel", price: 96, rating: 4, inventoryStatus: "INSTOCK", icon: "pi pi-shopping-bag" },
    { id: 8, name: "Minimal Desk Clock", category: "Home", price: 42, rating: 3, inventoryStatus: "INSTOCK", icon: "pi pi-clock" },
    { id: 9, name: "Insulated Water Bottle", category: "Outdoors", price: 35, rating: 5, inventoryStatus: "OUTOFSTOCK", icon: "pi pi-box" },
]);

const layout = ref("grid");
const layoutOptions = [
    { label: "List", value: "list", icon: "pi pi-bars" },
    { label: "Grid", value: "grid", icon: "pi pi-table" },
];
const sortKey = ref("price-asc");
const sortOptions = [
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Name: A to Z", value: "name-asc" },
    { label: "Rating: High to Low", value: "rating-desc" },
];
const sortField = ref("price");
const sortOrder = ref(1);
const statusMessage = ref(`Showing ${products.value.length} local demo products.`);
const priceFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function onSortChange(event) {
    const value = event?.value ?? sortKey.value;
    const sorting = {
        "price-asc": { field: "price", order: 1 },
        "price-desc": { field: "price", order: -1 },
        "name-asc": { field: "name", order: 1 },
        "rating-desc": { field: "rating", order: -1 },
    }[value];

    if (!sorting) {
        return;
    }

    sortField.value = sorting.field;
    sortOrder.value = sorting.order;
    const label = sortOptions.find((option) => option.value === value)?.label ?? value;
    statusMessage.value = `Sorted by ${label}.`;
}

function onLayoutChange(value) {
    statusMessage.value = `Switched to ${value} layout.`;
}

function statusClass(status) {
    const classes = {
        INSTOCK: "bg-emerald-800 text-white",
        LOWSTOCK: "bg-amber-800 text-white",
        OUTOFSTOCK: "bg-red-700 text-white",
    };
    return classes[status] ?? "bg-surface-200 text-surface-900 dark:bg-surface-700 dark:text-surface-0";
}

function addToCart(product) {
    statusMessage.value = `${product.name} added to the demo cart.`;
}

function formatPrice(value) {
    return priceFormatter.format(value);
}
</script>

<template>
    <section class="space-y-4" aria-labelledby="list-heading">
        <header>
            <h1 id="list-heading" tabindex="-1" class="text-2xl font-semibold">List</h1>
            <p class="mt-1 text-muted-color">
                Browse local demo products in a list or grid, change the sort order, and page through the results.
            </p>
        </header>

        <p role="note" class="rounded-border border border-surface bg-surface-0 p-3 text-sm text-muted-color dark:bg-surface-900">
            Product images are replaced with decorative icons; no product API or image assets are used in V1.
        </p>

        <p id="list-status" class="min-h-5 text-sm text-emerald-800 dark:text-emerald-200" role="status">
            {{ statusMessage }}
        </p>

        <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <DataView
                :value="products"
                :layout="layout"
                :rows="6"
                :sort-field="sortField"
                :sort-order="sortOrder"
                paginator
            >
                <template #header>
                    <div class="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div class="w-full sm:w-64">
                            <label id="list-sort-label" for="list-sort" class="mb-1 block text-sm font-medium">Sort products</label>
                            <Select
                                v-model="sortKey"
                                input-id="list-sort"
                                aria-labelledby="list-sort-label"
                                :options="sortOptions"
                                option-label="label"
                                option-value="value"
                                append-to="#overlay-target"
                                :pt="{ list: { 'aria-label': 'Sort products' } }"
                                class="w-full"
                                @change="onSortChange"
                            />
                        </div>
                        <div>
                            <span id="list-layout-label" class="mb-1 block text-sm font-medium">Layout</span>
                            <SelectButton
                                v-model="layout"
                                :options="layoutOptions"
                                option-label="label"
                                option-value="value"
                                :allow-empty="false"
                                aria-labelledby="list-layout-label"
                                @change="onLayoutChange($event.value)"
                            >
                                <template #option="{ option }">
                                    <span class="inline-flex items-center gap-2 !text-surface-900 dark:!text-surface-0">
                                        <i :class="option.icon" aria-hidden="true"></i>
                                        <span>{{ option.label }}</span>
                                    </span>
                                </template>
                            </SelectButton>
                        </div>
                    </div>
                </template>

                <template #list="{ items }">
                    <div class="flex flex-col">
                        <div
                            v-for="(item, index) in items"
                            :key="item.id"
                            class="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                            :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }"
                        >
                            <div
                                class="flex h-24 w-24 shrink-0 items-center justify-center rounded-border bg-surface-50 text-3xl text-emerald-800 dark:bg-surface-800 dark:text-emerald-200"
                                aria-hidden="true"
                            >
                                <i :class="item.icon"></i>
                            </div>
                            <div class="flex flex-1 flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <p class="text-sm text-muted-color">{{ item.category }}</p>
                                    <p class="mt-1 text-lg font-medium">{{ item.name }}</p>
                                    <p class="mt-1 text-sm">
                                        {{ item.rating }} / 5
                                        <i class="pi pi-star-fill text-amber-700 dark:text-amber-300" aria-hidden="true"></i>
                                    </p>
                                </div>
                                <div class="flex flex-wrap items-center gap-3">
                                    <span class="rounded px-2 py-1 text-xs font-semibold" :class="statusClass(item.inventoryStatus)">
                                        {{ item.inventoryStatus }}
                                    </span>
                                    <span class="text-xl font-semibold">{{ formatPrice(item.price) }}</span>
                                    <Button
                                        type="button"
                                        :label="item.inventoryStatus === 'OUTOFSTOCK' ? 'Out of stock' : 'Add to cart'"
                                        icon="pi pi-shopping-cart"
                                        :disabled="item.inventoryStatus === 'OUTOFSTOCK'"
                                        :aria-label="item.inventoryStatus === 'OUTOFSTOCK' ? `Out of stock: ${item.name}` : `Add to cart: ${item.name}`"
                                        class="!bg-emerald-700 !text-white"
                                        @click="addToCart(item)"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <template #grid="{ items }">
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <div
                            v-for="item in items"
                            :key="item.id"
                            class="flex flex-col rounded-border border border-surface-200 bg-surface-0 p-4 dark:border-surface-700 dark:bg-surface-900"
                        >
                            <div
                                class="mb-4 flex h-32 items-center justify-center rounded-border bg-surface-50 text-4xl text-emerald-800 dark:bg-surface-800 dark:text-emerald-200"
                                aria-hidden="true"
                            >
                                <i :class="item.icon"></i>
                            </div>
                            <div class="flex flex-1 flex-col gap-3">
                                <div>
                                    <p class="text-sm text-muted-color">{{ item.category }}</p>
                                    <p class="mt-1 text-lg font-medium">{{ item.name }}</p>
                                    <p class="mt-1 text-sm">
                                        {{ item.rating }} / 5
                                        <i class="pi pi-star-fill text-amber-700 dark:text-amber-300" aria-hidden="true"></i>
                                    </p>
                                </div>
                                <div class="mt-auto flex flex-wrap items-center justify-between gap-3">
                                    <span class="rounded px-2 py-1 text-xs font-semibold" :class="statusClass(item.inventoryStatus)">
                                        {{ item.inventoryStatus }}
                                    </span>
                                    <span class="text-xl font-semibold">{{ formatPrice(item.price) }}</span>
                                </div>
                                <Button
                                    type="button"
                                    :label="item.inventoryStatus === 'OUTOFSTOCK' ? 'Out of stock' : 'Add to cart'"
                                    icon="pi pi-shopping-cart"
                                    :disabled="item.inventoryStatus === 'OUTOFSTOCK'"
                                    :aria-label="item.inventoryStatus === 'OUTOFSTOCK' ? `Out of stock: ${item.name}` : `Add to cart: ${item.name}`"
                                    class="!bg-emerald-700 !text-white"
                                    @click="addToCart(item)"
                                />
                            </div>
                        </div>
                    </div>
                </template>
            </DataView>
        </div>
    </section>
</template>
