<script setup>
defineOptions({ name: "DocumentationDemo" });
</script>

<!-- Adapted from upstream Sakai Documentation.vue with local stack commands and no legacy SCSS: https://github.com/primefaces/sakai-vue/blob/master/src/views/utilities/Documentation.vue -->
<template>
    <section class="space-y-4" aria-labelledby="documentation-heading">
        <header>
            <h1 id="documentation-heading" tabindex="-1" class="text-2xl font-semibold">Documentation</h1>
            <p class="mt-1 text-muted-color">
                Quick reference for this Symfony + Vue starter and its Sakai demo routes.
            </p>
        </header>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="getting-started-heading"
        >
            <h2 id="getting-started-heading" class="mb-3 text-lg font-semibold">Getting started</h2>
            <p>Start the development stack, then build the frontend assets:</p>
            <pre class="mt-3 overflow-x-auto rounded border border-surface bg-surface-50 p-3 text-sm dark:bg-surface-950"><code>make dev-up
make npm-install
make npm-build</code></pre>
            <p class="mt-3 text-sm text-muted-color">
                Dev serves plain HTTP on <code>http://localhost:9180</code>; UAT uses LAN port 9180.
                Prod is HTTPS through the shared Caddy proxy, which forwards to the FrankenPHP
                worker on port 9180.
            </p>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="quality-gates-heading"
        >
            <h2 id="quality-gates-heading" class="mb-3 text-lg font-semibold">Quality gates</h2>
            <p>Run the same checks locally that the project expects before merging:</p>
            <pre class="mt-3 overflow-x-auto rounded border border-surface bg-surface-50 p-3 text-sm dark:bg-surface-950"><code>make npm-lint
make npm-test
make npm-build
make dev-test</code></pre>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="layout-heading"
        >
            <h2 id="layout-heading" class="mb-3 text-lg font-semibold">Project layout</h2>
            <ul class="list-disc space-y-2 pl-5">
                <li><code>assets/layout/</code>: Sakai shell chrome shared by every SPA route.</li>
                <li><code>assets/views/</code>: demo pages routed by Vue Router.</li>
                <li><code>assets/router/</code>: route records and navigation guards, split into batches.</li>
                <li><code>assets/service/api.js</code>: JS client for the API Platform Demo resource.</li>
                <li><code>docs/stack/sakai-inventory.md</code>: covered routes and deliberate deviations.</li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="frontend-heading"
        >
            <h2 id="frontend-heading" class="mb-3 text-lg font-semibold">Frontend conventions</h2>
            <ul class="list-disc space-y-2 pl-5">
                <li>Vue SFCs use plain JavaScript in V1; JSDoc carries contract shapes.</li>
                <li>PrimeVue 5's plugin is configuration-only, so components are imported in each view.</li>
                <li>Tailwind 4 with <code>tailwindcss-primeui</code> replaces PrimeFlex and upstream SCSS.</li>
                <li>Dark mode uses PrimeVue's <code>.p-dark</code> selector on the document root.</li>
                <li>
                    Tailwind and PrimeVue theme CSS are imported in the Vue entry; Twig injects the
                    license and CSP nonce globals that the entry consumes.
                </li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="sources-heading"
        >
            <h2 id="sources-heading" class="mb-3 text-lg font-semibold">Sources</h2>
            <ul class="list-disc space-y-2 pl-5">
                <li>
                    <a
                        class="text-link underline hover:text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        href="https://router.vuejs.org/guide/advanced/lazy-loading"
                        rel="noopener noreferrer"
                        target="_blank"
                    >Vue Router lazy loading</a>
                </li>
                <li>
                    <a
                        class="text-link underline hover:text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        href="https://primevue.org/vite/"
                        rel="noopener noreferrer"
                        target="_blank"
                    >PrimeVue with Vite</a>
                </li>
                <li>
                    <a
                        class="text-link underline hover:text-link-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                        href="https://github.com/primefaces/sakai-vue"
                        rel="noopener noreferrer"
                        target="_blank"
                    >Upstream Sakai Vue demo</a>
                </li>
            </ul>
        </section>
    </section>
</template>
