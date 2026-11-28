<script setup>
import AutoComplete from "primevue/autocomplete";
import DatePicker from "primevue/datepicker";
import InputNumber from "primevue/inputnumber";
import InputTags from "primevue/inputtags";
import InputText from "primevue/inputtext";
import vMask from "primevue/mask";
import Password from "primevue/password";
import Select from "primevue/select";
import Textarea from "primevue/textarea";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Every invalid control gets a visible, id-linked error message (WCAG 3.3.1).
defineOptions({ name: "InvalidStateDemo" });

const countries = [
    { name: "Australia", code: "AU" },
    { name: "Brazil", code: "BR" },
    { name: "Canada", code: "CA" },
    { name: "France", code: "FR" },
    { name: "Germany", code: "DE" },
    { name: "Japan", code: "JP" },
    { name: "United States", code: "US" },
];
const cities = [
    { name: "New York", code: "NY" },
    { name: "Rome", code: "RM" },
    { name: "London", code: "LDN" },
    { name: "Istanbul", code: "IST" },
    { name: "Paris", code: "PRS" },
];
const fields = ref({
    text: "",
    country: null,
    date: null,
    tags: [],
    password: "",
    mask: "",
    number: null,
    city: null,
    cities: [],
    textarea: "",
});
const filteredCountries = ref([]);

// Popups target the persistent #overlay-target inside the main landmark so they
// remain reachable by landmark navigation and survive route unmounts.
// appendTo accepts a selector: https://primevue.dev/llms/components/select.md

// Aura puts aria-selected on the day span, where ARIA does not allow it.
const datePickerPt = {
    day: { "aria-selected": null },
    dayCell: ({ context }) => ({ "aria-selected": context.selected }),
};

function searchCountry(event) {
    const query = event.query.toLowerCase();
    filteredCountries.value = countries.filter((country) => country.name.toLowerCase().startsWith(query));
}

// PrimeVue writes aria-valuenow imperatively on blur/Enter; remove its invalid "null" value.
function sanitizeNumberValue(event) {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.getAttribute("aria-valuenow") === "null") {
        input.removeAttribute("aria-valuenow");
    }
}
</script>

<!-- Adapted from upstream Sakai InvalidState.vue with inline fixtures and explicit error descriptions: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/InvalidState.vue -->
<template>
    <section class="space-y-4" aria-labelledby="invalid-state-heading">
        <header>
            <h1 id="invalid-state-heading" tabindex="-1" class="text-2xl font-semibold">Invalid State</h1>
            <p class="mt-1 text-muted-color">
                PrimeVue's invalid styling with visible error text connected to each control.
            </p>
        </header>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="invalid-state-examples-heading">
            <h2 id="invalid-state-examples-heading" class="mb-4 text-lg font-semibold">Invalid fields</h2>
            <div class="grid grid-cols-12 gap-4">
                <div class="col-span-12 md:col-span-6">
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-inputtext">InputText</label>
                        <InputText id="iv-inputtext" v-model="fields.text" aria-describedby="iv-inputtext-error" invalid fluid />
                        <small id="iv-inputtext-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a valid value.</small>
                    </div>
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-autocomplete">AutoComplete</label>
                        <AutoComplete
                            v-model="fields.country"
                            input-id="iv-autocomplete"
                            :suggestions="filteredCountries"
                            option-label="name"
                            placeholder="Search countries"
                            append-to="#overlay-target"
                            :input-props="{ 'aria-describedby': 'iv-autocomplete-error' }"
                            invalid
                            fluid
                            @complete="searchCountry"
                        />
                        <small id="iv-autocomplete-error" class="mt-1 block text-red-700 dark:text-red-300">Choose a country.</small>
                    </div>
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-calendar">DatePicker</label>
                        <DatePicker
                            v-model="fields.date"
                            input-id="iv-calendar"
                            append-to="#overlay-target"
                            :pt="{
                                ...datePickerPt,
                                pcInputText: { root: { 'aria-describedby': 'iv-calendar-error' } },
                            }"
                            show-icon
                            invalid
                            fluid
                        />
                        <small id="iv-calendar-error" class="mt-1 block text-red-700 dark:text-red-300">Choose a date.</small>
                    </div>
                    <div class="mb-4">
                        <label id="iv-tags-label" class="mb-2 block text-sm font-medium" for="iv-tags">InputTags</label>
                        <InputTags
                            v-model="fields.tags"
                            input-id="iv-tags"
                            append-to="#overlay-target"
                            :pt="{
                                root: {
                                    role: 'group',
                                    'aria-orientation': null,
                                    'aria-labelledby': 'iv-tags-label',
                                },
                            }"
                            :input-props="{ 'aria-describedby': 'iv-tags-error' }"
                            placeholder="Add a tag"
                            invalid
                            fluid
                        >
                            <template #chip="{ value, removeCallback }">
                                <span class="inline-flex items-center gap-1 rounded-border bg-surface-100 px-2 py-1 text-sm dark:bg-surface-800">
                                    <span>{{ value }}</span>
                                    <button
                                        type="button"
                                        class="inline-flex h-6 w-6 items-center justify-center rounded-border hover:bg-surface-200 dark:hover:bg-surface-700"
                                        :aria-label="`Remove ${value}`"
                                        @click="removeCallback"
                                    >
                                        <i class="pi pi-times text-xs" aria-hidden="true"></i>
                                    </button>
                                </span>
                            </template>
                        </InputTags>
                        <small id="iv-tags-error" class="mt-1 block text-red-700 dark:text-red-300">Add at least one tag.</small>
                    </div>
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-password">Password</label>
                        <Password
                            v-model="fields.password"
                            input-id="iv-password"
                            append-to="#overlay-target"
                            :feedback="false"
                            :input-props="{
                                'aria-expanded': null,
                                'aria-haspopup': null,
                                'aria-describedby': 'iv-password-error',
                            }"
                            invalid
                            fluid
                        />
                        <small id="iv-password-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a password.</small>
                    </div>
                </div>

                <div class="col-span-12 md:col-span-6">
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-mask">Mask</label>
                        <InputText
                            id="iv-mask"
                            v-model="fields.mask"
                            v-mask="{ mask: '99/99/9999', slotChar: 'mm/dd/yyyy' }"
                            inputmode="numeric"
                            placeholder="99/99/9999"
                            aria-describedby="iv-mask-error"
                            invalid
                            fluid
                        />
                        <small id="iv-mask-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a full date.</small>
                    </div>
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-number">InputNumber</label>
                        <InputNumber
                            v-model="fields.number"
                            input-id="iv-number"
                            :pt="{ pcInputText: { root: { 'aria-describedby': 'iv-number-error' } } }"
                            invalid
                            fluid
                            @focusout="sanitizeNumberValue"
                            @keydown="sanitizeNumberValue"
                        />
                        <small id="iv-number-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a number.</small>
                    </div>
                    <div class="mb-4">
                        <label id="iv-select-label" class="mb-2 block text-sm font-medium" for="iv-select">Select</label>
                        <Select
                            v-model="fields.city"
                            input-id="iv-select"
                            :options="cities"
                            option-label="name"
                            append-to="#overlay-target"
                            aria-labelledby="iv-select-label"
                            :pt="{ label: { 'aria-describedby': 'iv-select-error' } }"
                            invalid
                            fluid
                        />
                        <small id="iv-select-error" class="mt-1 block text-red-700 dark:text-red-300">Choose a city.</small>
                    </div>
                    <div class="mb-4">
                        <label id="iv-multiselect-label" class="mb-2 block text-sm font-medium" for="iv-multiselect">Select (multiple)</label>
                        <Select
                            v-model="fields.cities"
                            input-id="iv-multiselect"
                            :options="cities"
                            option-label="name"
                            append-to="#overlay-target"
                            aria-labelledby="iv-multiselect-label"
                            :pt="{ label: { 'aria-describedby': 'iv-multiselect-error' } }"
                            multiple
                            invalid
                            fluid
                        />
                        <small id="iv-multiselect-error" class="mt-1 block text-red-700 dark:text-red-300">Choose at least one city.</small>
                    </div>
                    <div class="mb-4">
                        <label class="mb-2 block text-sm font-medium" for="iv-textarea">Textarea</label>
                        <Textarea
                            id="iv-textarea"
                            v-model="fields.textarea"
                            rows="3"
                            aria-describedby="iv-textarea-error"
                            invalid
                            fluid
                        />
                        <small id="iv-textarea-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a message.</small>
                    </div>
                </div>
            </div>
        </section>
    </section>
</template>
