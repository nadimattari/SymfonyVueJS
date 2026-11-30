<script setup>
import { computed, onMounted, ref } from "vue";

import BestSellingWidget   from '../components/dashboard/BestSellingWidget.vue';
import NotificationsWidget from '../components/dashboard/NotificationsWidget.vue';
import RecentSalesWidget   from '../components/dashboard/RecentSalesWidget.vue';
import RevenueStreamWidget from '../components/dashboard/RevenueStreamWidget.vue';

import StatsWidget from '../components/dashboard/StatsWidget.vue';


import { getDemos } from "../service/api.js";

// Vue 3.5 compiler macro: https://vuejs.org/api/sfc-script-setup.html#defineoptions
defineOptions({ name: "SakaiDashboard" });

const demos   = ref([]);
const total   = ref(0);
const loading = ref(true);
const error   = ref("");

const activeCount = computed(() => demos.value.filter((demo) => demo.active).length);

async function loadDemos() {
    loading.value = true;
    error.value = "";

    try {
        const collection = await getDemos();
        demos.value = collection.member.slice(0, 5);
        total.value = collection.totalItems;
    } catch (cause) {
        error.value = cause instanceof Error ? cause.message : "The demo API could not be loaded.";
        demos.value = [];
        total.value = 0;
    } finally {
        loading.value = false;
    }
}

onMounted(loadDemos);
</script>

<!-- Adapted from upstream Sakai's Dashboard composition: https://github.com/primefaces/sakai-vue/blob/master/src/views/Dashboard.vue -->
<template>
    <section class="space-y-6" aria-labelledby="dashboard-heading">
        <header>
            <h1 id="dashboard-heading" tabindex="-1" class="text-2xl font-semibold">Dashboard</h1>
            <p class="mt-1 text-muted-color">
                A compact Sakai-style overview backed by the read-only Demo API.
            </p>
        </header>

        <div
            v-if="error"
            role="alert"
            class="rounded-border border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
            <p>{{ error }}</p>
            <button
                type="button"
                class="mt-3 rounded border border-current px-3 py-1 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                @click="loadDemos"
            >
                Retry
            </button>
        </div>

        <dl class="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Demo API summary">
            <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
                <dt class="text-sm text-muted-color">Total demos</dt>
                <dd class="mt-1 text-2xl font-semibold">{{ loading ? "—" : total }}</dd>
            </div>
            <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
                <dt class="text-sm text-muted-color">Loaded demos</dt>
                <dd class="mt-1 text-2xl font-semibold">{{ loading ? "—" : demos.length }}</dd>
            </div>
            <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
                <dt class="text-sm text-muted-color">Active in view</dt>
                <dd class="mt-1 text-2xl font-semibold">{{ loading ? "—" : activeCount }}</dd>
            </div>
        </dl>

        <div class="grid gap-4 xl:grid-cols-2">
            <section
                class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                aria-labelledby="recent-demos-heading"
            >
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 id="recent-demos-heading" class="text-lg font-semibold">Recent demos</h2>
                    <RouterLink
                        to="/pages/crud"
                        class="text-link underline hover:text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                    >
                        Open CRUD demo
                    </RouterLink>
                </div>

                <p v-if="loading" role="status" aria-busy="true" class="mt-4 text-muted-color">
                    Loading demos…
                </p>
                <p v-else-if="!demos.length" class="mt-4 text-muted-color">No demo records are available.</p>
                <ol v-else class="mt-4 divide-y divide-surface">
                    <li v-for="demo in demos" :key="demo.id" class="flex items-start justify-between gap-4 py-3">
                        <div>
                            <p class="font-medium">{{ demo.name }}</p>
                            <p class="text-sm text-muted-color">{{ demo.description }}</p>
                        </div>
                        <span class="shrink-0 text-sm text-color">{{ demo.active ? "Active" : "Inactive" }}</span>
                    </li>
                </ol>
            </section>

            <section
                class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                aria-labelledby="stack-status-heading"
            >
                <h2 id="stack-status-heading" class="text-lg font-semibold">Stack status</h2>
                <ul class="mt-4 space-y-3 text-sm">
                    <li class="flex items-start gap-2">
                        <i class="pi pi-check-circle mt-0.5 text-link" aria-hidden="true"></i>
                        <span>Symfony 7.4, API Platform 5 and PostgreSQL serve the Demo resource.</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <i class="pi pi-check-circle mt-0.5 text-link" aria-hidden="true"></i>
                        <span>Vue Router and PrimeVue render client-side routes inside the Sakai layout.</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <i class="pi pi-info-circle mt-0.5 text-link" aria-hidden="true"></i>
                        <span>Write operations remain out of scope for the V1 read-only API.</span>
                    </li>
                </ul>
            </section>
        </div>

        <div class="grid grid-cols-12 gap-8">
            <StatsWidget />

            <div class="col-span-12 xl:col-span-6">
                <RecentSalesWidget />
                <BestSellingWidget />
            </div>
            <div class="col-span-12 xl:col-span-6">
                <RevenueStreamWidget />
                <NotificationsWidget />
            </div>
        </div>
    </section>
</template>
