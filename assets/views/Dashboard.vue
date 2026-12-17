<script setup>
// Vue 3.5 compiler macro: https://vuejs.org/api/sfc-script-setup.html#defineoptions
defineOptions({ name: "DashboardView" });
</script>

<template>
    <section class="space-y-6" aria-labelledby="dashboard-heading">
        <header>
            <h1 id="dashboard-heading" tabindex="-1" class="text-2xl font-semibold">Dashboard</h1>
            <p class="mt-1 text-muted-color">
                Welcome to SymfonyVueJS
            </p>
        </header>
        <div class="grid grid-cols-12 gap-8">
            Main contents
        </div>
    </section>
</template>
