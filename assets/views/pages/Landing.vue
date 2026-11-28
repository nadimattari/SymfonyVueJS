<script setup>
import { ref } from "vue";

defineOptions({ name: "LandingDemo" });

// Six local widgets replace the upstream landing widgets and images. No data is
// fetched and no asset is loaded from a CDN.
const stats = [
    { label: "Local widgets", value: "6", icon: "pi pi-th-large" },
    { label: "Route batches", value: "4", icon: "pi pi-sitemap" },
    { label: "Network calls", value: "0", icon: "pi pi-bolt" },
];

const quickLinks = [
    { to: "/uikit/input", label: "Explore inputs", detail: "Local form fixtures", icon: "pi pi-check-square" },
    { to: "/blocks", label: "Browse blocks", detail: "Starter layout snippets", icon: "pi pi-box" },
    { to: "/utilities/icons", label: "Find an icon", detail: "Installed PrimeIcons classes", icon: "pi pi-search" },
];

const activity = [
    { id: "routes", title: "Route parity shipped", detail: "Ten primary paths and four menu children now resolve locally.", icon: "pi pi-check-circle" },
    { id: "cache", title: "Hashed assets cached", detail: "Build output uses an immutable one-year cache policy.", icon: "pi pi-clock" },
    { id: "overlay", title: "Overlays stay in the shell", detail: "Dialogs and menus target the shared landmark container.", icon: "pi pi-shield" },
];

const people = [
    { initials: "AM", name: "Ada Morgan", role: "Starter maintainer" },
    { initials: "JL", name: "Jules Lane", role: "Frontend reviewer" },
    { initials: "SK", name: "Sam Kim", role: "Accessibility reviewer" },
];

const focuses = [
    { id: "accessibility", label: "Accessibility", detail: "Keep labels, focus, and landmarks explicit." },
    { id: "performance", label: "Performance", detail: "Keep demos local and routes lazy." },
    { id: "clarity", label: "Clarity", detail: "Prefer small fixtures over copied demos." },
];
const selectedFocus = ref("accessibility");
</script>

<!-- Adapted from upstream Sakai Landing.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/pages/Landing.vue -->
<template>
    <section class="space-y-4" aria-labelledby="landing-heading">
        <header>
            <h1 id="landing-heading" tabindex="-1" class="text-2xl font-semibold">Landing</h1>
            <p class="mt-1 text-muted-color">
                A local landing page showing the starter's route, cache, and accessibility work.
            </p>
        </header>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-intro-heading"
        >
            <h2 id="landing-intro-heading" class="text-lg font-semibold">Welcome to the starter</h2>
            <div class="mt-3 grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                <p class="text-color">
                    This page uses generated gradients and local fixtures only. It stays inside the
                    Sakai shell so the skip link, menu, dark-mode toggle, and route focus behavior
                    remain available here.
                </p>
                <div
                    class="flex min-h-24 items-center justify-center rounded-xl bg-linear-to-br from-emerald-800 to-sky-700 text-white"
                    role="img"
                    aria-label="Abstract emerald-to-blue gradient representing the local starter"
                >
                    <i class="pi pi-compass text-4xl" aria-hidden="true"></i>
                </div>
            </div>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-stats-heading"
        >
            <h2 id="landing-stats-heading" class="text-lg font-semibold">At a glance</h2>
            <ul class="mt-3 grid gap-3 sm:grid-cols-3">
                <li
                    v-for="stat in stats"
                    :key="stat.label"
                    class="rounded-md border border-surface p-3"
                >
                    <i :class="stat.icon" class="text-lg text-emerald-700 dark:text-emerald-400" aria-hidden="true"></i>
                    <span class="mt-2 block text-2xl font-semibold">{{ stat.value }}</span>
                    <span class="block text-sm text-muted-color">{{ stat.label }}</span>
                </li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-links-heading"
        >
            <h2 id="landing-links-heading" class="text-lg font-semibold">Quick links</h2>
            <ul class="mt-3 grid gap-2 md:grid-cols-3">
                <li v-for="link in quickLinks" :key="link.to">
                    <RouterLink
                        :to="link.to"
                        class="flex min-h-20 h-full flex-col justify-center rounded-md border border-surface px-3 py-2 text-color hover:bg-surface-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:hover:bg-surface-800 dark:focus-visible:outline-emerald-300"
                    >
                        <span class="flex items-center gap-2 text-sm font-semibold">
                            <i :class="link.icon" aria-hidden="true"></i>
                            {{ link.label }}
                        </span>
                        <span class="mt-1 text-sm text-muted-color">{{ link.detail }}</span>
                    </RouterLink>
                </li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-activity-heading"
        >
            <h2 id="landing-activity-heading" class="text-lg font-semibold">Recent local work</h2>
            <ol class="mt-3 space-y-3">
                <li v-for="item in activity" :key="item.id" class="flex gap-3">
                    <i :class="item.icon" class="mt-1 text-emerald-700 dark:text-emerald-400" aria-hidden="true"></i>
                    <span>
                        <span class="block text-sm font-semibold">{{ item.title }}</span>
                        <span class="block text-sm text-muted-color">{{ item.detail }}</span>
                    </span>
                </li>
            </ol>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-people-heading"
        >
            <h2 id="landing-people-heading" class="text-lg font-semibold">Reviewers</h2>
            <ul class="mt-3 grid gap-3 sm:grid-cols-3">
                <li v-for="person in people" :key="person.initials" class="flex items-center gap-3">
                    <span
                        class="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-sm font-semibold text-white"
                        aria-hidden="true"
                    >
                        {{ person.initials }}
                    </span>
                    <span>
                        <span class="block text-sm font-semibold">{{ person.name }}</span>
                        <span class="block text-sm text-muted-color">{{ person.role }}</span>
                    </span>
                </li>
            </ul>
        </section>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="landing-focus-heading"
        >
            <h2 id="landing-focus-heading" class="text-lg font-semibold">Starter focus</h2>
            <ul class="mt-3 flex flex-wrap gap-2">
                <li v-for="focus in focuses" :key="focus.id">
                    <button
                        type="button"
                        class="min-h-11 rounded-md border border-surface px-3 py-2 text-sm text-color hover:bg-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:hover:bg-surface-800 dark:focus-visible:outline-emerald-300"
                        :aria-pressed="focus.id === selectedFocus"
                        @click="selectedFocus = focus.id"
                    >
                        {{ focus.label }}
                    </button>
                </li>
            </ul>
            <p aria-live="polite" role="status" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
                {{ focuses.find((focus) => focus.id === selectedFocus).detail }}
            </p>
        </section>
    </section>
</template>
