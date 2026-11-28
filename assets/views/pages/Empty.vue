<script setup>
// Adapted from upstream Sakai Empty.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/pages/Empty.vue
defineOptions({ name: "EmptyPageDemo" });
</script>

<template>
    <section class="space-y-4" aria-labelledby="empty-page-heading">
        <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <h1 id="empty-page-heading" tabindex="-1" class="text-2xl font-semibold">Empty Page</h1>
            <p class="mt-2 text-muted-color">
                Use this page to start from scratch and place your custom content.
            </p>
        </div>
    </section>
</template>
