<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import DemoTable from "../components/DemoTable.vue";
import { getDemo, getDemos } from "../service/api.js";

const route = useRoute();
const router = useRouter();

const demos = ref([]);
const selectedDemo = ref(null);
const loadingDemos = ref(true);
const loadingDetail = ref(false);
const collectionError = ref("");
const detailError = ref("");
let collectionRequest = 0;
let detailRequest = 0;

const selectedId = computed(() => {
    const rawId = route.params.demoId;

    if (typeof rawId !== "string" || !/^\d+$/.test(rawId)) {
        return null;
    }

    const id = Number(rawId);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
});

function messageFor(cause) {
    return cause instanceof Error ? cause.message : "The request could not be completed.";
}

async function loadDemos() {
    const requestId = ++collectionRequest;
    loadingDemos.value = true;
    collectionError.value = "";

    try {
        const collection = await getDemos();
        if (requestId !== collectionRequest) {
            return;
        }
        demos.value = collection.member;
    } catch (cause) {
        if (requestId !== collectionRequest) {
            return;
        }
        demos.value = [];
        collectionError.value = messageFor(cause);
    } finally {
        if (requestId === collectionRequest) {
            loadingDemos.value = false;
        }
    }
}

async function loadDetail(id) {
    const requestId = ++detailRequest;
    loadingDetail.value = true;
    detailError.value = "";
    selectedDemo.value = null;

    try {
        const demo = await getDemo(id);
        if (requestId === detailRequest) {
            selectedDemo.value = demo;
        }
    } catch (cause) {
        if (requestId === detailRequest) {
            detailError.value = messageFor(cause);
        }
    } finally {
        if (requestId === detailRequest) {
            loadingDetail.value = false;
        }
    }
}

watch(
    selectedId,
    (id) => {
        if (id === null) {
            ++detailRequest;
            loadingDetail.value = false;
            detailError.value = "";
            selectedDemo.value = null;
            return;
        }

        loadDetail(id);
    },
    { immediate: true },
);

onMounted(loadDemos);

function selectDemo(id) {
    router.push({ name: "demo-detail", params: { demoId: String(id) } });
}

function closeDetail() {
    router.push({ name: "crud" });
}
</script>

<!-- CRUD structure adapted from upstream Sakai, limited to the V1 read-only API: https://github.com/primefaces/sakai-vue/blob/master/src/views/pages/Crud.vue -->
<template>
    <section class="space-y-4" aria-labelledby="crud-heading">
        <header>
            <h1 id="crud-heading" tabindex="-1" class="text-2xl font-semibold">Demo records</h1>
            <p class="mt-1 text-muted-color">
                Browse API Platform Demo records and inspect one item without leaving the SPA.
            </p>
        </header>

        <p
            role="note"
            class="rounded-border border border-surface bg-surface-0 p-3 text-sm text-muted-color dark:bg-surface-900"
        >
            The V1 demo API is read-only. Create, edit and delete controls are intentionally omitted.
        </p>

        <div
            v-if="collectionError"
            role="alert"
            class="rounded-border border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
            <p>{{ collectionError }}</p>
            <button
                type="button"
                class="mt-3 rounded border border-current px-3 py-1 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                @click="loadDemos"
            >
                Retry
            </button>
        </div>

        <DemoTable :demos="demos" :busy="loadingDemos" :selected-id="selectedId" @select="selectDemo" />

        <section
            v-if="selectedId !== null"
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="demo-detail-heading"
        >
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 id="demo-detail-heading" class="text-lg font-semibold">Demo detail</h2>
                <button
                    type="button"
                    class="rounded border border-surface px-3 py-1 text-sm font-medium text-color hover:bg-surface-100 dark:hover:bg-surface-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                    @click="closeDetail"
                >
                    Close detail
                </button>
            </div>

            <p v-if="loadingDetail" role="status" aria-busy="true" class="mt-3 text-muted-color">
                Loading demo {{ selectedId }}…
            </p>
            <div
                v-else-if="detailError"
                role="alert"
                class="mt-3 rounded-border border border-red-300 bg-red-50 p-3 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
            >
                <p>{{ detailError }}</p>
                <button
                    type="button"
                    class="mt-2 rounded border border-current px-3 py-1 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                    @click="loadDetail(selectedId)"
                >
                    Retry
                </button>
            </div>
            <dl v-else-if="selectedDemo" class="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                    <dt class="text-sm text-muted-color">ID</dt>
                    <dd class="font-medium">{{ selectedDemo.id }}</dd>
                </div>
                <div>
                    <dt class="text-sm text-muted-color">Status</dt>
                    <dd class="font-medium">{{ selectedDemo.active ? "Active" : "Inactive" }}</dd>
                </div>
                <div class="sm:col-span-2">
                    <dt class="text-sm text-muted-color">Name</dt>
                    <dd class="font-medium">{{ selectedDemo.name }}</dd>
                </div>
                <div class="sm:col-span-2">
                    <dt class="text-sm text-muted-color">Description</dt>
                    <dd>{{ selectedDemo.description }}</dd>
                </div>
            </dl>
            <p v-else class="mt-3 text-muted-color">Demo {{ selectedId }} could not be loaded.</p>
        </section>
    </section>
</template>
