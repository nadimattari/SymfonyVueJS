<script setup>
import Button from "primevue/button";
import { RouterLink } from "vue-router";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Static demo only: no role checks or backend authorization is performed.
defineOptions({ name: "AuthAccessDeniedDemo" });

// asChild does not forward the Button class prop, so style the RouterLink itself.
const dashboardLinkClass = "!bg-amber-800 !text-white";
</script>

<template>
    <div class="flex min-h-[60vh] items-center justify-center py-8">
        <div
            class="w-full max-w-[34rem] rounded-[2rem] bg-surface-0 p-8 ring-1 ring-amber-300 dark:bg-surface-900 dark:ring-amber-700 sm:p-12"
        >
            <div class="flex flex-col items-center gap-4 text-center">
                <span
                    class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-800 text-2xl text-amber-900 dark:border-amber-300 dark:text-amber-200"
                    aria-hidden="true"
                >
                    <i class="pi pi-lock" aria-hidden="true"></i>
                </span>
                <h1 id="access-heading" tabindex="-1" class="text-4xl font-bold text-surface-900 dark:text-surface-0 lg:text-5xl">
                    Access Denied
                </h1>
                <p class="text-muted-color">
                    You do not have the necessary permissions. Please contact an administrator.
                </p>
                <span
                    class="mb-4 flex h-32 w-32 items-center justify-center rounded-full border-2 border-dashed border-amber-500 text-amber-700 dark:border-amber-300 dark:text-amber-200"
                    aria-hidden="true"
                >
                    <i class="pi pi-lock text-6xl" aria-hidden="true"></i>
                </span>
                <Button as-child severity="warn">
                    <template #default="slotProps">
                        <RouterLink to="/" :class="[slotProps.class, dashboardLinkClass]">Go to Dashboard</RouterLink>
                    </template>
                </Button>
            </div>
        </div>
    </div>
</template>
