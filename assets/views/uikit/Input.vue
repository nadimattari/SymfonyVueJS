<script setup>
import AutoComplete from "primevue/autocomplete";
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import DatePicker from "primevue/datepicker";
import FloatLabel from "primevue/floatlabel";
import IconField from "primevue/iconfield";
import InputColor from "primevue/inputcolor";
import InputColorArea from "primevue/inputcolorarea";
import InputColorAreaBackground from "primevue/inputcolorareabackground";
import InputColorAreaHandle from "primevue/inputcolorareahandle";
import InputColorInput from "primevue/inputcolorinput";
import InputColorSlider from "primevue/inputcolorslider";
import InputColorSliderHandle from "primevue/inputcolorsliderhandle";
import InputColorSliderTrack from "primevue/inputcolorslidertrack";
import InputColorSwatch from "primevue/inputcolorswatch";
import InputColorSwatchBackground from "primevue/inputcolorswatchbackground";
import InputColorTransparencyGrid from "primevue/inputcolortransparencygrid";
import InputGroup from "primevue/inputgroup";
import InputGroupAddon from "primevue/inputgroupaddon";
import InputIcon from "primevue/inputicon";
import InputNumber from "primevue/inputnumber";
import InputTags from "primevue/inputtags";
import InputText from "primevue/inputtext";
import Knob from "primevue/knob";
import Listbox from "primevue/listbox";
import RadioButton from "primevue/radiobutton";
import Rating from "primevue/rating";
import Select from "primevue/select";
import SelectButton from "primevue/selectbutton";
import Slider from "primevue/slider";
import Textarea from "primevue/textarea";
import ToggleButton from "primevue/togglebutton";
import ToggleSwitch from "primevue/toggleswitch";
import TreeSelect from "primevue/treeselect";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// InputColor is compositional: https://primevue.dev/llms/components/inputcolor.md
defineOptions({ name: "InputDemo" });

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
const treeNodes = [
    {
        key: "0",
        label: "Documents",
        children: [
            { key: "0-0", label: "Applications" },
            { key: "0-1", label: "Downloads" },
        ],
    },
    {
        key: "1",
        label: "Photos",
        children: [
            { key: "1-0", label: "Holiday" },
            { key: "1-1", label: "Family" },
        ],
    },
];
const options = [
    { name: "Option 1" },
    { name: "Option 2" },
    { name: "Option 3" },
];

const fields = ref({
    text: "",
    textarea: "",
    disabled: "Disabled value",
    invalid: "",
    username: "",
    float: "",
    autocomplete: [],
    date: null,
    number: null,
    tags: [],
    slider: 50,
    rating: null,
    color: "#1976D2",
    knob: 50,
    radio: null,
    checkboxes: [],
    toggle: false,
    listbox: null,
    select: null,
    multiselect: [],
    node: null,
    toggleButton: false,
    selectButton: null,
    selectButtons: [],
    groupUsername: "",
    groupPrice: null,
    keyword: "",
    confirm: "",
    groupConfirm: false,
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

// TreeSelect delegates node markup to Tree, whose passthrough exposes the toggle button.
// https://primevue.dev/llms/components/treeselect.md and /tree.md
const treeSelectPt = {
    dropdown: { "aria-label": "Show tree items" },
    pcTree: {
        nodeToggleButton: ({ context }) => ({
            "aria-label": `${context.expanded ? "Collapse" : "Expand"} ${context.node.label ?? "node"}`,
        }),
    },
};

// PrimeVue writes aria-valuenow imperatively on blur/Enter; remove its invalid "null" value.
function sanitizeNumberValue(event) {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.getAttribute("aria-valuenow") === "null") {
        input.removeAttribute("aria-valuenow");
    }
}

function searchCountry(event) {
    const query = event.query.toLowerCase();
    filteredCountries.value = countries.filter((country) => country.name.toLowerCase().startsWith(query));
}
</script>

<!-- Adapted from upstream Sakai Input.vue; repeated data and assets are replaced with local fixtures: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Input.vue -->
<template>
    <section class="space-y-4" aria-labelledby="input-heading">
        <header>
            <h1 id="input-heading" tabindex="-1" class="text-2xl font-semibold">Input</h1>
            <p class="mt-1 text-muted-color">
                PrimeVue form controls with local demo data. Nothing is submitted or stored.
            </p>
        </header>

        <div class="flex flex-col gap-8 md:flex-row">
            <div class="space-y-4 md:w-1/2">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="input-text-heading">
                    <h2 id="input-text-heading" class="mb-4 text-lg font-semibold">Text and pickers</h2>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-text">InputText</label>
                            <InputText id="input-text" v-model="fields.text" placeholder="Default" fluid />
                        </div>
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-disabled">Disabled</label>
                            <InputText id="input-disabled" v-model="fields.disabled" disabled fluid />
                        </div>
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-invalid">Invalid</label>
                            <InputText id="input-invalid" v-model="fields.invalid" aria-describedby="input-invalid-error" invalid fluid />
                            <small id="input-invalid-error" class="mt-1 block text-red-700 dark:text-red-300">Enter a valid value.</small>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-username">Icon field</label>
                            <IconField>
                                <InputIcon class="pi pi-user" aria-hidden="true" />
                                <InputText id="input-username" v-model="fields.username" placeholder="Username" fluid />
                            </IconField>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <FloatLabel>
                                <InputText id="input-float" v-model="fields.float" type="text" fluid />
                                <label for="input-float">Float label</label>
                            </FloatLabel>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-textarea">Textarea</label>
                            <Textarea id="input-textarea" v-model="fields.textarea" rows="3" auto-resize fluid />
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-autocomplete">AutoComplete</label>
                            <!-- PrimeVue nests the combobox inside the chip list, so a labelled group is the only valid container role here. -->
                            <AutoComplete
                                v-model="fields.autocomplete"
                                input-id="input-autocomplete"
                                :suggestions="filteredCountries"
                                option-label="name"
                                placeholder="Search countries"
                                append-to="#overlay-target"
                                :pt="{
                                    inputMultiple: {
                                        role: 'group',
                                        'aria-orientation': null,
                                        'aria-label': 'Selected countries',
                                    },
                                    chipItem: {
                                        role: 'presentation',
                                        'aria-label': null,
                                        'aria-selected': null,
                                        'aria-setsize': null,
                                        'aria-posinset': null,
                                    },
                                    inputChip: { role: 'presentation' },
                                    pcChip: { removeIcon: { tabindex: -1 } },
                                    dropdown: { 'aria-label': 'Show country suggestions' },
                                }"
                                dropdown
                                multiple
                                fluid
                                @complete="searchCountry"
                            />
                        </div>
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-calendar">DatePicker</label>
                            <DatePicker
                                v-model="fields.date"
                                input-id="input-calendar"
                                append-to="#overlay-target"
                                :pt="datePickerPt"
                                show-icon
                                show-button-bar
                                fluid
                            />
                        </div>
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-number">InputNumber</label>
                            <InputNumber
                                v-model="fields.number"
                                input-id="input-number"
                                show-buttons
                                mode="decimal"
                                fluid
                                @focusout="sanitizeNumberValue"
                                @keydown="sanitizeNumberValue"
                            />
                        </div>
                        <div class="col-span-12 md:col-span-4">
                            <label id="input-tags-label" class="mb-2 block text-sm font-medium" for="input-tags">InputTags</label>
                            <InputTags
                                v-model="fields.tags"
                                input-id="input-tags"
                                append-to="#overlay-target"
                                aria-labelledby="input-tags-label"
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
                        </div>
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="input-values-heading">
                    <h2 id="input-values-heading" class="mb-4 text-lg font-semibold">Values</h2>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-12">
                            <label class="mb-2 block text-sm font-medium" for="input-slider-value">Slider</label>
                            <InputText id="input-slider-value" :model-value="String(fields.slider)" readonly fluid />
                            <Slider v-model="fields.slider" class="mt-3" aria-label="Slider value" />
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <h3 id="input-rating-label" class="mb-2 text-sm font-medium">Rating</h3>
                            <Rating v-model="fields.rating" aria-labelledby="input-rating-label" />
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <h3 id="input-color-label" class="mb-2 text-sm font-medium">InputColor</h3>
                            <div class="max-w-xs space-y-2" role="group" aria-labelledby="input-color-label">
                                <InputColor v-model="fields.color" format="hex">
                                    <InputColorArea>
                                        <InputColorAreaBackground />
                                        <InputColorAreaHandle />
                                    </InputColorArea>
                                    <div class="mt-2 flex items-center gap-2">
                                        <InputColorSlider>
                                            <InputColorTransparencyGrid />
                                            <InputColorSliderTrack />
                                            <InputColorSliderHandle />
                                        </InputColorSlider>
                                    </div>
                                    <InputColorInput channel="hex" class="mt-2" fluid />
                                    <InputColorSwatch class="mt-2">
                                        <InputColorTransparencyGrid />
                                        <InputColorSwatchBackground />
                                    </InputColorSwatch>
                                </InputColor>
                            </div>
                        </div>
                        <div class="col-span-12">
                            <h3 id="input-knob-label" class="mb-2 text-sm font-medium">Knob</h3>
                            <Knob
                                v-model="fields.knob"
                                aria-labelledby="input-knob-label"
                                :step="10"
                                :min="-50"
                                :max="50"
                                value-template="{value}%"
                            />
                        </div>
                    </div>
                </section>
            </div>
            <div class="space-y-4 md:w-1/2">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="input-selection-heading">
                    <h2 id="input-selection-heading" class="mb-4 text-lg font-semibold">Selection</h2>
                    <div class="grid grid-cols-12 gap-4">
                        <fieldset class="col-span-12 md:col-span-4">
                            <legend class="mb-2 text-sm font-medium">RadioButton</legend>
                            <div v-for="city in cities" :key="`radio-${city.code}`" class="mb-2 flex items-center gap-2">
                                <RadioButton v-model="fields.radio" :input-id="`input-radio-${city.code}`" name="input-radio" :value="city.name" />
                                <label :for="`input-radio-${city.code}`">{{ city.name }}</label>
                            </div>
                        </fieldset>
                        <fieldset class="col-span-12 md:col-span-4">
                            <legend class="mb-2 text-sm font-medium">Checkbox</legend>
                            <div v-for="city in cities" :key="`check-${city.code}`" class="mb-2 flex items-center gap-2">
                                <Checkbox v-model="fields.checkboxes" :input-id="`input-check-${city.code}`" name="input-check" :value="city.name" />
                                <label :for="`input-check-${city.code}`">{{ city.name }}</label>
                            </div>
                        </fieldset>
                        <div class="col-span-12 md:col-span-4">
                            <label class="mb-2 block text-sm font-medium" for="input-switch">ToggleSwitch</label>
                            <div class="flex items-center gap-2">
                                <ToggleSwitch v-model="fields.toggle" input-id="input-switch" />
                                <label for="input-switch">{{ fields.toggle ? "On" : "Off" }}</label>
                            </div>
                        </div>
                        <div class="col-span-12 xl:col-span-6">
                            <h3 id="input-listbox-label" class="mb-2 text-sm font-medium">Listbox</h3>
                            <Listbox
                                v-model="fields.listbox"
                                :options="cities"
                                option-label="name"
                                aria-labelledby="input-listbox-label"
                                :pt="{
                                    hiddenFirstFocusableEl: { tabindex: -1 },
                                    hiddenLastFocusableEl: { tabindex: -1 },
                                }"
                                filter
                                fluid
                            />
                        </div>
                        <div class="col-span-12 xl:col-span-6 space-y-4">
                            <div>
                                <label class="mb-2 block text-sm font-medium" for="input-select">Select</label>
                                <Select
                                    v-model="fields.select"
                                    input-id="input-select"
                                    :options="cities"
                                    option-label="name"
                                    placeholder="Select"
                                    append-to="#overlay-target"
                                    fluid
                                />
                            </div>
                            <div>
                                <label class="mb-2 block text-sm font-medium" for="input-multiselect">Select (multiple)</label>
                                <Select
                                    v-model="fields.multiselect"
                                    input-id="input-multiselect"
                                    :options="countries"
                                    option-label="name"
                                    placeholder="Select countries"
                                    append-to="#overlay-target"
                                    multiple
                                    filter
                                    fluid
                                />
                            </div>
                            <div>
                                <label class="mb-2 block text-sm font-medium" for="input-treeselect">TreeSelect</label>
                                <TreeSelect
                                    v-model="fields.node"
                                    input-id="input-treeselect"
                                    :options="treeNodes"
                                    placeholder="Select item"
                                    append-to="#overlay-target"
                                    :pt="treeSelectPt"
                                    fluid
                                />
                            </div>
                        </div>
                        <div class="col-span-12 xl:col-span-6">
                            <h3 id="input-togglebutton-label" class="mb-2 text-sm font-medium">ToggleButton</h3>
                            <div role="group" aria-labelledby="input-togglebutton-label">
                                <ToggleButton
                                    v-model="fields.toggleButton"
                                    on-label="Yes"
                                    off-label="No"
                                    class="w-40"
                                />
                            </div>
                        </div>
                        <div class="col-span-12 xl:col-span-6 space-y-4">
                            <div>
                                <h3 id="input-selectbutton-label" class="mb-2 text-sm font-medium">SelectButton</h3>
                                <SelectButton
                                    v-model="fields.selectButton"
                                    :options="options"
                                    option-label="name"
                                    aria-labelledby="input-selectbutton-label"
                                />
                            </div>
                            <div>
                                <h3 id="input-selectbutton-multiple-label" class="mb-2 text-sm font-medium">SelectButton (multiple)</h3>
                                <SelectButton
                                    v-model="fields.selectButtons"
                                    :options="options"
                                    option-label="name"
                                    aria-labelledby="input-selectbutton-multiple-label"
                                    multiple
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="input-groups-heading">
                    <h2 id="input-groups-heading" class="mb-4 text-lg font-semibold">Input groups</h2>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-group-username">Username</label>
                            <InputGroup>
                                <InputGroupAddon><i class="pi pi-user" aria-hidden="true"></i></InputGroupAddon>
                                <InputText id="input-group-username" v-model="fields.groupUsername" placeholder="Username" />
                            </InputGroup>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-group-price">Price</label>
                            <InputGroup>
                                <InputGroupAddon><i class="pi pi-clock" aria-hidden="true"></i></InputGroupAddon>
                                <InputNumber v-model="fields.groupPrice" input-id="input-group-price" placeholder="Price" />
                                <InputGroupAddon>$</InputGroupAddon>
                                <InputGroupAddon>.00</InputGroupAddon>
                            </InputGroup>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-group-keyword">Keyword</label>
                            <InputGroup>
                                <Button label="Search" class="!bg-emerald-700 !text-white" />
                                <InputText id="input-group-keyword" v-model="fields.keyword" placeholder="Keyword" />
                            </InputGroup>
                        </div>
                        <div class="col-span-12 md:col-span-6">
                            <label class="mb-2 block text-sm font-medium" for="input-group-confirm">Confirm</label>
                            <InputGroup>
                                <InputGroupAddon>
                                    <Checkbox v-model="fields.groupConfirm" input-id="input-group-confirm" binary aria-label="Confirm" />
                                </InputGroupAddon>
                                <InputText v-model="fields.confirm" placeholder="Confirm" aria-label="Confirmation text" />
                            </InputGroup>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </section>
</template>
