<script setup>
import AutoComplete from "primevue/autocomplete";
import DatePicker from "primevue/datepicker";
import FloatLabel from "primevue/floatlabel";
import InputGroup from "primevue/inputgroup";
import InputGroupAddon from "primevue/inputgroupaddon";
import InputNumber from "primevue/inputnumber";
import InputTags from "primevue/inputtags";
import InputText from "primevue/inputtext";
import vMask from "primevue/mask";
import Select from "primevue/select";
import Textarea from "primevue/textarea";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// v-mask is still a directive in v5: https://primevue.dev/llms/components/mask.md
defineOptions({ name: "FloatLabelDemo" });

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

const filteredCountries = ref([]);
const fields = ref({
    text: "",
    country: null,
    date: null,
    tags: [],
    mask: "",
    number: null,
    group: "",
    city: null,
    selectedCities: [],
    textarea: "",
});

// Aura puts aria-selected on the day span, where ARIA does not allow it.
// Move the selected state to the grid cell instead: https://primevue.dev/llms/components/datepicker.md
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
    if (input instanceof HTMLInputElement && input.id === "fl-number" && input.getAttribute("aria-valuenow") === "null") {
        input.removeAttribute("aria-valuenow");
    }
}
</script>

<!-- Adapted from upstream Sakai FloatLabel.vue, converted to JS with explicit PrimeVue 5 imports and inline data: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/FloatLabel.vue -->
<template>
    <section class="space-y-4" aria-labelledby="float-label-heading">
        <header>
            <h1 id="float-label-heading" tabindex="-1" class="text-2xl font-semibold">Float Label</h1>
            <p class="mt-1 text-muted-color">
                Labels that move into the field on focus. All values stay in this browser.
            </p>
        </header>

        <section
            class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
            aria-labelledby="float-label-examples-heading"
        >
            <h2 id="float-label-examples-heading" class="mb-4 text-lg font-semibold">Input Examples</h2>
            <div class="grid grid-cols-12 gap-4">
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <InputText id="fl-inputtext" v-model="fields.text" type="text" fluid />
                        <label for="fl-inputtext">InputText</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <AutoComplete
                            v-model="fields.country"
                            input-id="fl-autocomplete"
                            append-to="#overlay-target"
                            :suggestions="filteredCountries"
                            option-label="name"
                            placeholder="Search"
                            fluid
                            @complete="searchCountry"
                        />
                        <label for="fl-autocomplete">AutoComplete</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <DatePicker v-model="fields.date" input-id="fl-calendar" :pt="datePickerPt" show-icon append-to="#overlay-target" fluid />
                        <label for="fl-calendar">DatePicker</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <InputTags
                            v-model="fields.tags"
                            input-id="fl-tags"
                            append-to="#overlay-target"
                            aria-labelledby="fl-tags-label"
                            :pt="{ root: { role: 'group', 'aria-orientation': null } }"
                            placeholder="Add a tag"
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
                        <label id="fl-tags-label" for="fl-tags">InputTags</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <InputText
                            id="fl-mask"
                            v-model="fields.mask"
                            v-mask="{ mask: '99/99/9999', slotChar: 'mm/dd/yyyy' }"
                            inputmode="numeric"
                            placeholder="99/99/9999"
                            fluid
                        />
                        <label for="fl-mask">Mask</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <InputNumber
                            v-model="fields.number"
                            input-id="fl-number"
                            :pt="{ pcInputText: { 'aria-valuenow': fields.number ?? null } }"
                            fluid
                            @focusout="sanitizeNumberValue"
                            @keydown="sanitizeNumberValue"
                        />
                        <label for="fl-number">InputNumber</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <InputGroup>
                        <InputGroupAddon>
                            <i class="pi pi-user" aria-hidden="true"></i>
                        </InputGroupAddon>
                        <FloatLabel>
                            <InputText id="fl-inputgroup" v-model="fields.group" type="text" fluid />
                            <label for="fl-inputgroup">InputGroup</label>
                        </FloatLabel>
                    </InputGroup>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <Select
                            v-model="fields.city"
                            input-id="fl-select"
                            append-to="#overlay-target"
                            :options="cities"
                            option-label="name"
                            placeholder="Select One"
                            aria-labelledby="fl-select-label"
                            fluid
                        />
                        <label id="fl-select-label" for="fl-select">Select</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <Select
                            v-model="fields.selectedCities"
                            input-id="fl-multiselect"
                            append-to="#overlay-target"
                            :options="cities"
                            option-label="name"
                            multiple
                            placeholder="Select Cities"
                            aria-labelledby="fl-multiselect-label"
                            fluid
                        />
                        <label id="fl-multiselect-label" for="fl-multiselect">Select (multiple)</label>
                    </FloatLabel>
                </div>
                <div class="col-span-12 md:col-span-4">
                    <FloatLabel>
                        <Textarea id="fl-textarea" v-model="fields.textarea" rows="3" fluid />
                        <label for="fl-textarea">Textarea</label>
                    </FloatLabel>
                </div>
            </div>
        </section>
    </section>
</template>
