<script setup>
import Button from "primevue/button";
import { RouterLink } from "vue-router";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Static demo only: no error state or recovery flow is wired to the backend.
defineOptions({ name: "AuthErrorDemo" });

// asChild does not forward the Button class prop, so style the RouterLink itself.
const dashboardLinkClass = "!bg-red-700 !text-white";
</script>

<template>
    <div class="flex min-h-[60vh] items-center justify-center py-8">
        <div
            class="w-full max-w-[34rem] rounded-[2rem] bg-surface-0 p-8 ring-1 ring-red-300 dark:bg-surface-900 dark:ring-red-700 sm:p-12"
        >
            <div class="flex flex-col items-center gap-4 text-center">
                <span
                    class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-red-800 text-2xl text-red-800 dark:border-red-300 dark:text-red-200"
                    aria-hidden="true"
                >
                    <i class="pi pi-exclamation-circle" aria-hidden="true"></i>
                </span>
                <h1 id="error-heading" tabindex="-1" class="text-4xl font-bold text-surface-900 dark:text-surface-0 lg:text-5xl">
                    An Error Occurred
                </h1>
                <p class="text-muted-color">
                    The requested resource is not available. Please try again later.
                </p>
                <span
                    class="mb-4 flex h-32 w-32 items-center justify-center rounded-full border-2 border-dashed border-red-600 text-red-700 dark:border-red-300 dark:text-red-200"
                    aria-hidden="true"
                >
                    <i class="pi pi-exclamation-circle text-6xl" aria-hidden="true"></i>
                </span>
                <Button as-child severity="danger">
                    <template #default="slotProps">
                        <RouterLink to="/" :class="[slotProps.class, dashboardLinkClass]">Go to Dashboard</RouterLink>
                    </template>
                </Button>
            </div>
        </div>
    </div>
</template>
