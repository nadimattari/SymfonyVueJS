<script setup>
import Card from "primevue/card";
import Timeline from "primevue/timeline";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
defineOptions({ name: "TimelineDemo" });

const orderEvents = ref([
    { status: "Ordered", date: "15/10/2020 10:30", icon: "pi pi-shopping-cart", markerClass: "bg-fuchsia-700 text-white" },
    { status: "Processing", date: "15/10/2020 14:00", icon: "pi pi-cog", markerClass: "bg-violet-700 text-white" },
    { status: "Shipped", date: "15/10/2020 16:15", icon: "pi pi-envelope", markerClass: "bg-amber-500 text-zinc-950" },
    { status: "Delivered", date: "16/10/2020 10:00", icon: "pi pi-check", markerClass: "bg-slate-600 text-white" },
]);

const years = ref(["2020", "2021", "2022", "2023"]);
</script>

<!-- Adapted from upstream Sakai Timeline.vue, converted to JS and explicit PrimeVue 5 imports: https://github.com/primefaces/sakai-vue/blob/master/src/views/pages/Timeline.vue -->
<template>
    <section class="space-y-4" aria-labelledby="timeline-heading">
        <header>
            <h1 id="timeline-heading" tabindex="-1" class="text-2xl font-semibold">Timeline</h1>
            <p class="mt-1 text-muted-color">
                Static order and year timelines; no data is loaded from a server.
            </p>
        </header>

        <div class="grid grid-cols-12 gap-4">
            <section
                v-for="variant in [
                    { id: 'timeline-left', title: 'Left Align', align: undefined },
                    { id: 'timeline-right', title: 'Right Align', align: 'right' },
                    { id: 'timeline-alternate', title: 'Alternate Align', align: 'alternate' },
                ]"
                :key="variant.id"
                class="col-span-12 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900 md:col-span-6"
                :aria-labelledby="variant.id"
            >
                <h2 :id="variant.id" class="mb-4 text-lg font-semibold">{{ variant.title }}</h2>
                <Timeline :value="orderEvents" :align="variant.align">
                    <template #content="{ item }">{{ item.status }}</template>
                </Timeline>
            </section>

            <section
                class="col-span-12 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900 md:col-span-6"
                aria-labelledby="timeline-opposite-heading"
            >
                <h2 id="timeline-opposite-heading" class="mb-4 text-lg font-semibold">Opposite Content</h2>
                <Timeline :value="orderEvents">
                    <template #opposite="{ item }">
                        <small class="text-muted-color">{{ item.date }}</small>
                    </template>
                    <template #content="{ item }">{{ item.status }}</template>
                </Timeline>
            </section>
        </div>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="timeline-custom-heading"
        >
            <h2 id="timeline-custom-heading" class="mb-4 text-lg font-semibold">Custom Timeline</h2>
            <Timeline :value="orderEvents" align="alternate">
                <template #marker="{ item }">
                    <span
                        class="z-[1] flex h-8 w-8 items-center justify-center rounded-full"
                        :class="item.markerClass"
                        aria-hidden="true"
                    >
                        <i :class="item.icon"></i>
                    </span>
                </template>
                <template #content="{ item }">
                    <Card>
                        <template #title>{{ item.status }}</template>
                        <template #subtitle>{{ item.date }}</template>
                        <template #content>
                            <p class="text-sm text-muted-color">
                                This static entry shows the Timeline component's card slot. Nothing was ordered or shipped.
                            </p>
                        </template>
                    </Card>
                </template>
            </Timeline>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="timeline-horizontal-heading"
        >
            <h2 id="timeline-horizontal-heading" class="mb-4 text-lg font-semibold">Horizontal</h2>
            <div v-for="align in ['top', 'bottom', 'alternate']" :key="align" class="mb-4 last:mb-0">
                <h3 class="mb-2 text-base font-semibold capitalize">{{ align }} Align</h3>
                <Timeline :value="years" layout="horizontal" :align="align">
                    <template #content="{ item }">{{ item }}</template>
                </Timeline>
            </div>
        </section>
    </section>
</template>
