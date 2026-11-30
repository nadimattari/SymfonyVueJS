<script setup>
import { onMounted, ref } from 'vue';

import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Button from 'primevue/button';

import { ProductService } from '../../service/ProductService';

const products = ref(null);

function formatCurrency(value) {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function productImage(product) {
    const initials = product.name.match(/\b[A-Z]/g)?.join('').slice(0, 2) || 'P';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="50" height="35" viewBox="0 0 50 35"><rect width="50" height="35" rx="4" fill="#e2e8f0"/><text x="25" y="23" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" fill="#334155">${initials}</text></svg>`;

    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data));
});
</script>

<template>
    <div class="card rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
        <div class="font-semibold text-xl mb-4">Recent Sales</div>
        <DataTable :value="products || []" :rows="5" :paginator="true" responsive-layout="scroll">
            <Column style="width: 15%" header="Image">
                <template #body="slotProps">
                    <template v-if="slotProps.data">
                        <img
                            :src="productImage(slotProps.data)"
                            :alt="`Product image for ${slotProps.data.name}`"
                            width="50"
                            height="35"
                            class="shadow"
                        />
                    </template>
                </template>
            </Column>
            <Column field="name" header="Name" :sortable="true" style="width: 35%"></Column>
            <Column field="price" header="Price" :sortable="true" style="width: 35%">
                <template #body="slotProps">
                    <template v-if="slotProps.data">{{ formatCurrency(slotProps.data.price) }}</template>
                </template>
            </Column>
            <Column style="width: 15%" header="View">
                <template #body="slotProps">
                    <template v-if="slotProps.data">
                        <Button
                            icon="pi pi-search"
                            type="button"
                            :aria-label="`View ${slotProps.data.name}`"
                            class="p-button-text"
                        ></Button>
                    </template>
                </template>
            </Column>
        </DataTable>
    </div>
</template>
