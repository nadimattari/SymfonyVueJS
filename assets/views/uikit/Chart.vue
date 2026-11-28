<script setup>
defineOptions({ name: "ChartDemo" });

// Local fixture replaces chart.js and datalabels; the SVG has a text alternative.
const series = [
    { label: "Alpha", value: 8 },
    { label: "Beta", value: 14 },
    { label: "Gamma", value: 11 },
    { label: "Delta", value: 17 },
];
const summary = series.map((item) => `${item.label} ${item.value}`).join(", ");
</script>

<!-- Adapted from upstream Sakai Chart.vue: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Chart.vue -->
<template>
    <section class="space-y-4" aria-labelledby="charts-heading">
        <header>
            <h1 id="charts-heading" tabindex="-1" class="text-2xl font-semibold">Charts</h1>
            <p class="mt-1 text-muted-color">
                A dependency-free SVG chart with a visible data table and a text description.
            </p>
        </header>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
            <h2 id="charts-bar-heading" class="text-lg font-semibold">Local bar chart</h2>
            <figure class="mt-3">
                <svg
                    class="h-48 w-full max-w-2xl"
                    viewBox="0 0 320 170"
                    role="img"
                    aria-labelledby="charts-svg-title charts-svg-desc"
                >
                    <title id="charts-svg-title">Bar chart of local demo values</title>
                    <desc id="charts-svg-desc">{{ summary }}.</desc>
                    <g aria-hidden="true">
                        <line x1="20" y1="140" x2="310" y2="140" stroke="currentColor" />
                        <rect
                            v-for="(item, index) in series"
                            :key="item.label"
                            :x="35 + index * 75"
                            :y="140 - item.value * 7"
                            width="48"
                            :height="item.value * 7"
                            rx="4"
                            class="fill-emerald-700 dark:fill-emerald-400"
                        />
                        <text
                            v-for="(item, index) in series"
                            :key="`${item.label}-label`"
                            :x="59 + index * 75"
                            y="158"
                            text-anchor="middle"
                            class="fill-current text-xs"
                        >
                            {{ item.label }}
                        </text>
                    </g>
                </svg>
                <figcaption class="mt-2 text-sm text-muted-color">
                    Values are local fixtures: {{ summary }}.
                </figcaption>
            </figure>

            <table class="mt-4 w-full max-w-md text-left text-sm">
                <caption class="sr-only">Chart values</caption>
                <thead>
                    <tr class="border-b border-surface">
                        <th scope="col" class="py-2 font-semibold">Series</th>
                        <th scope="col" class="py-2 font-semibold">Value</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in series" :key="`row-${item.label}`" class="border-b border-surface">
                        <th scope="row" class="py-2 font-normal">{{ item.label }}</th>
                        <td class="py-2">{{ item.value }}</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </section>
</template>
