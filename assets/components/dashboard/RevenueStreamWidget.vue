<script setup>
const labels = ['Q1', 'Q2', 'Q3', 'Q4'];
const series = [
    { label: 'Subscriptions', color: '--p-primary-400', values: [4000, 10000, 15000, 4000] },
    { label: 'Advertising', color: '--p-primary-300', values: [2100, 8400, 2400, 7500] },
    { label: 'Affiliate', color: '--p-primary-200', values: [4100, 5200, 3400, 7400] }
];
const baseline = 220;
const chartHeight = 180;
const maxTotal = 24000;

const quarters = labels.map((label, index) => {
    let offset = 0;

    const bars = series.map((item) => {
        const value = item.values[index];
        const height = Math.round((value / maxTotal) * chartHeight);
        const bar = {
            label: item.label,
            color: item.color,
            value,
            x: 55 + index * 90,
            y: baseline - offset - height,
            width: 56,
            height
        };
        offset += height;

        return bar;
    });

    return { label, bars, labelX: 83 + index * 90 };
});

const summary = quarters
    .map((quarter) => `${quarter.label}: ${quarter.bars.map((bar) => `${bar.label} ${bar.value}`).join(', ')}`)
    .join('; ');
</script>

<template>
    <div class="card rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900">
        <div class="font-semibold text-xl mb-4">Revenue Stream</div>
        <figure class="m-0">
            <svg
                class="h-80 w-full"
                viewBox="0 0 420 260"
                role="img"
                aria-labelledby="revenue-chart-title revenue-chart-desc"
            >
                <title id="revenue-chart-title">Stacked bar chart of quarterly revenue streams</title>
                <desc id="revenue-chart-desc">{{ summary }}.</desc>
                <g aria-hidden="true">
                    <line
                        v-for="tick in [0, 6000, 12000, 18000, 24000]"
                        :key="tick"
                        x1="40"
                        :y1="baseline - (tick / maxTotal) * chartHeight"
                        x2="410"
                        :y2="baseline - (tick / maxTotal) * chartHeight"
                        stroke="currentColor"
                        opacity="0.2"
                    />
                    <g v-for="quarter in quarters" :key="quarter.label">
                        <rect
                            v-for="bar in quarter.bars"
                            :key="bar.label"
                            :x="bar.x"
                            :y="bar.y"
                            :width="bar.width"
                            :height="bar.height"
                            rx="4"
                            :style="{ fill: `var(${bar.color})` }"
                        />
                        <text
                            :x="quarter.labelX"
                            :y="baseline + 18"
                            text-anchor="middle"
                            class="dashboard-chart-label text-xs"
                        >
                            {{ quarter.label }}
                        </text>
                    </g>
                    <text x="40" y="16" class="dashboard-chart-label text-xs">Revenue</text>
                </g>
            </svg>
            <figcaption class="mt-2 text-sm text-muted-color">
                Quarterly revenue for subscriptions, advertising, and affiliate streams.
            </figcaption>
        </figure>

        <table class="sr-only">
            <caption>Revenue stream values by quarter</caption>
            <thead>
                <tr>
                    <th scope="col">Quarter</th>
                    <th v-for="item in series" :key="item.label" scope="col">{{ item.label }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="quarter in quarters" :key="quarter.label">
                    <th scope="row">{{ quarter.label }}</th>
                    <td v-for="bar in quarter.bars" :key="bar.label">{{ bar.value }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
