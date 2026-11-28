<script setup>
import { ref } from "vue";

defineOptions({ name: "MenuSeatDemo" });

const seats = ["A1", "A2", "B1", "B2"];
const selected = ref("A1");
</script>

<template>
    <section aria-labelledby="menu-seat-heading">
        <h1 id="menu-seat-heading" tabindex="-1" class="text-2xl font-semibold">Menu — Seat</h1>
        <p class="mt-1 text-muted-color">
            Pick a local seat. This fixture does not reserve anything.
        </p>
        <ul class="mt-3 flex flex-wrap gap-2" aria-label="Available seats">
            <li v-for="seat in seats" :key="seat">
                <button
                    type="button"
                    class="min-h-11 min-w-14 rounded-md border border-surface px-3 py-2 text-sm text-color hover:bg-surface-100 dark:hover:bg-surface-800"
                    :aria-pressed="seat === selected"
                    @click="selected = seat"
                >
                    {{ seat }}
                </button>
            </li>
        </ul>
        <p role="status" aria-live="polite" class="mt-3 text-sm text-emerald-800 dark:text-emerald-300">
            Seat {{ selected }} selected locally. No reservation was made.
        </p>
    </section>
</template>
