<template>
    <section class="mx-auto max-w-2xl rounded-border border border-surface p-6">
        <h1 class="text-2xl font-semibold" tabindex="-1">Sakai shell ready</h1>
        <p class="mt-2 text-muted-color">
            Vue Router is using HTML5 history mode; Symfony and Caddy fall back to the Twig shell for client-side routes.
        </p>
        <RouterLink to="/does-not-exist" class="mt-4 inline-block text-link underline hover:text-link-hover">
            Try an unknown route
        </RouterLink>
    </section>
</template>
