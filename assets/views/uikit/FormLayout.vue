<script setup>
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Select from "primevue/select";
import Textarea from "primevue/textarea";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
defineOptions({ name: "FormLayoutDemo" });

const stateOptions = ref([
    { name: "Option 1", code: "Option 1" },
    { name: "Option 2", code: "Option 2" },
    { name: "Option 3", code: "Option 3" },
]);
const selectedState = ref(null);
const firstName = ref("");
const lastName = ref("");
const statusMessage = ref("");

function submitDemo() {
    const name = [firstName.value.trim(), lastName.value.trim()].filter(Boolean).join(" ");
    statusMessage.value = name
        ? `${name} checked in the browser. Nothing was submitted.`
        : "Demo form checked in the browser. Nothing was submitted.";
}
</script>

<!-- Adapted from upstream Sakai FormLayout.vue, converted to JS and explicit PrimeVue 5 imports: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/FormLayout.vue -->
<template>
    <section class="space-y-4" aria-labelledby="form-layout-heading">
        <header>
            <h1 id="form-layout-heading" tabindex="-1" class="text-2xl font-semibold">Form Layout</h1>
            <p class="mt-1 text-muted-color">
                Sakai's form layout demos, using labelled PrimeVue controls and no network requests.
            </p>
        </header>

        <div class="grid grid-cols-12 gap-4">
            <div class="col-span-12 space-y-4 md:col-span-6">
                <section
                    class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                    aria-labelledby="vertical-form-heading"
                >
                    <h2 id="vertical-form-heading" class="mb-4 text-lg font-semibold">Vertical</h2>
                    <div class="mb-4 space-y-2">
                        <label for="name1" class="block text-sm font-medium">Name</label>
                        <InputText id="name1" type="text" autocomplete="name" fluid />
                    </div>
                    <div class="mb-4 space-y-2">
                        <label for="email1" class="block text-sm font-medium">Email</label>
                        <InputText id="email1" type="email" autocomplete="email" fluid />
                    </div>
                    <div class="space-y-2">
                        <label for="age1" class="block text-sm font-medium">Age</label>
                        <InputText id="age1" type="text" inputmode="numeric" fluid />
                    </div>
                </section>

                <section
                    class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                    aria-labelledby="vertical-grid-heading"
                >
                    <h2 id="vertical-grid-heading" class="mb-4 text-lg font-semibold">Vertical Grid</h2>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-12 space-y-2 md:col-span-6">
                            <label for="name2" class="block text-sm font-medium">Name</label>
                            <InputText id="name2" type="text" autocomplete="name" fluid />
                        </div>
                        <div class="col-span-12 space-y-2 md:col-span-6">
                            <label for="email2" class="block text-sm font-medium">Email</label>
                            <InputText id="email2" type="email" autocomplete="email" fluid />
                        </div>
                    </div>
                </section>
            </div>

            <div class="col-span-12 space-y-4 md:col-span-6">
                <section
                    class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                    aria-labelledby="horizontal-form-heading"
                >
                    <h2 id="horizontal-form-heading" class="mb-4 text-lg font-semibold">Horizontal</h2>
                    <div class="mb-4 grid grid-cols-12 items-center gap-2">
                        <label for="name3" class="col-span-12 text-sm font-medium md:col-span-2">Name</label>
                        <div class="col-span-12 md:col-span-10">
                            <InputText id="name3" type="text" autocomplete="name" fluid />
                        </div>
                    </div>
                    <div class="grid grid-cols-12 items-center gap-2">
                        <label for="email3" class="col-span-12 text-sm font-medium md:col-span-2">Email</label>
                        <div class="col-span-12 md:col-span-10">
                            <InputText id="email3" type="email" autocomplete="email" fluid />
                        </div>
                    </div>
                </section>

                <section
                    class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                    aria-labelledby="inline-form-heading"
                >
                    <h2 id="inline-form-heading" class="mb-4 text-lg font-semibold">Inline</h2>
                    <div class="flex flex-wrap items-end gap-4">
                        <div class="space-y-2">
                            <label for="firstname1" class="sr-only">Firstname</label>
                            <InputText id="firstname1" v-model="firstName" type="text" autocomplete="given-name" placeholder="Firstname" />
                        </div>
                        <div class="space-y-2">
                            <label for="lastname1" class="sr-only">Lastname</label>
                            <InputText id="lastname1" v-model="lastName" type="text" autocomplete="family-name" placeholder="Lastname" />
                        </div>
                        <!-- Aura's primary token has only 2.53:1 against white, so use the contrast severity. -->
                        <Button
                            type="button"
                            label="Submit"
                            severity="contrast"
                            class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:focus-visible:outline-emerald-300"
                            @click="submitDemo"
                        />
                    </div>
                    <p class="mt-3 text-sm text-muted-color" role="status" aria-live="polite">
                        {{ statusMessage || "Demo controls stay in the browser." }}
                    </p>
                </section>

                <section
                    class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                    aria-labelledby="help-text-heading"
                >
                    <h2 id="help-text-heading" class="mb-4 text-lg font-semibold">Help Text</h2>
                    <div class="space-y-2">
                        <label for="username" class="block text-sm font-medium">Username</label>
                        <InputText id="username" type="text" autocomplete="username" aria-describedby="username-help" fluid />
                        <small id="username-help" class="block text-sm text-muted-color">
                            Enter your username to reset your password.
                        </small>
                    </div>
                </section>
            </div>

            <section
                class="col-span-12 rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900"
                aria-labelledby="advanced-form-heading"
            >
                <h2 id="advanced-form-heading" class="mb-4 text-lg font-semibold">Advanced</h2>
                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-12 space-y-2 md:col-span-6">
                        <label for="firstname2" class="block text-sm font-medium">Firstname</label>
                        <InputText id="firstname2" type="text" autocomplete="given-name" fluid />
                    </div>
                    <div class="col-span-12 space-y-2 md:col-span-6">
                        <label for="lastname2" class="block text-sm font-medium">Lastname</label>
                        <InputText id="lastname2" type="text" autocomplete="family-name" fluid />
                    </div>
                    <div class="col-span-12 space-y-2">
                        <label for="address" class="block text-sm font-medium">Address</label>
                        <Textarea id="address" rows="4" autocomplete="street-address" fluid />
                    </div>
                    <div class="col-span-12 space-y-2 md:col-span-6">
                        <label for="city" class="block text-sm font-medium">City</label>
                        <InputText id="city" type="text" autocomplete="address-level2" fluid />
                    </div>
                    <div class="col-span-12 space-y-2 md:col-span-3">
                        <label id="state-label" for="state" class="block text-sm font-medium">State</label>
                        <!-- PrimeVue 5 Select renders a span combobox, so it has no native input for an autocomplete token. -->
                        <!-- PrimeVue's dark token does not resolve in this Chrome build; pin the field colors. -->
                        <Select
                            id="state"
                            v-model="selectedState"
                            append-to="#overlay-target"
                            :options="stateOptions"
                            option-label="name"
                            placeholder="Select One"
                            aria-labelledby="state-label"
                            class="!bg-white dark:!bg-zinc-900"
                            :pt="{ label: { class: '!text-slate-700 dark:!text-slate-50' } }"
                            fluid
                        />
                    </div>
                    <div class="col-span-12 space-y-2 md:col-span-3">
                        <label for="zip" class="block text-sm font-medium">Zip</label>
                        <InputText id="zip" type="text" autocomplete="postal-code" inputmode="numeric" fluid />
                    </div>
                </div>
            </section>
        </div>
    </section>
</template>
