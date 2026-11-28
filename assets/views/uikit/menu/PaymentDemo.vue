<script setup>
import { ref } from "vue";

defineOptions({ name: "MenuPaymentDemo" });

const methods = [
    { id: "card", label: "Card", detail: "Ending in 4242 (fixture)." },
    { id: "bank", label: "Bank transfer", detail: "Local demo account." },
    { id: "invoice", label: "Invoice", detail: "No address is collected." },
];
const selected = ref(methods[0].id);
</script>

<template>
    <section aria-labelledby="menu-payment-heading">
        <h1 id="menu-payment-heading" tabindex="-1" class="text-2xl font-semibold">Menu — Payment</h1>
        <p class="mt-1 text-muted-color">
            Choose a local payment method. No payment is processed or stored.
        </p>
        <ul class="mt-3 space-y-2">
            <li v-for="method in methods" :key="method.id">
                <button
                    type="button"
                    class="min-h-11 w-full rounded-md border border-surface px-3 py-2 text-left text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                    :aria-pressed="method.id === selected"
                    @click="selected = method.id"
                >
                    <span class="font-semibold">{{ method.label }}</span>
                    <span class="mt-1 block text-muted-color">{{ method.detail }}</span>
                </button>
            </li>
        </ul>
        <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
            {{ methods.find((method) => method.id === selected).label }} selected locally. No payment
            was processed.
        </p>
    </section>
</template>
