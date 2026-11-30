<script setup>
defineOptions({ name: "SourcePage" });
</script>

<template>
    <section class="mx-auto max-w-3xl space-y-4" aria-labelledby="source-heading">
        <header>
            <h1 id="source-heading" tabindex="-1" class="text-2xl font-semibold">Source</h1>
            <p class="mt-1 text-muted-color">
                This starter adapts the Sakai Vue demo and PrimeVue components.
            </p>
        </header>

        <div class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <ul class="space-y-4" role="list">
                <li>
                    <a
                        href="https://github.com/nadimattari/SymfonyVueJS"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-7 items-center gap-2 text-link underline hover:text-link-hover"
                    >
                        <i class="pi pi-github" aria-hidden="true"></i>
                        <span>This repository</span>
                        <span class="sr-only">(opens in a new tab)</span>
                    </a>
                    <p class="mt-1 text-sm text-muted-color">Source for this Symfony and Vue starter.</p>
                </li>
                <li>
                    <a
                        href="https://github.com/primefaces/sakai-vue"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-7 items-center gap-2 text-link underline hover:text-link-hover"
                    >
                        <i class="pi pi-github" aria-hidden="true"></i>
                        <span>Sakai Vue</span>
                        <span class="sr-only">(opens in a new tab)</span>
                    </a>
                    <p class="mt-1 text-sm text-muted-color">The upstream demo this layout is based on.</p>
                </li>
                <li>
                    <a
                        href="https://primevue.dev/"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex min-h-7 items-center gap-2 text-link underline hover:text-link-hover"
                    >
                        <i class="pi pi-link" aria-hidden="true"></i>
                        <span>PrimeVue</span>
                        <span class="sr-only">(opens in a new tab)</span>
                    </a>
                    <p class="mt-1 text-sm text-muted-color">Component documentation, API, and theming guide.</p>
                </li>
            </ul>
        </div>
    </section>
</template>
