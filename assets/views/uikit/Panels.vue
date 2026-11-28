<script setup>
import Accordion from "primevue/accordion";
import AccordionContent from "primevue/accordioncontent";
import AccordionHeader from "primevue/accordionheader";
import AccordionPanel from "primevue/accordionpanel";
import Button from "primevue/button";
import Card from "primevue/card";
import Divider from "primevue/divider";
import Fieldset from "primevue/fieldset";
import InputText from "primevue/inputtext";
import Menu from "primevue/menu";
import Panel from "primevue/panel";
import SplitButton from "primevue/splitbutton";
import Splitter from "primevue/splitter";
import SplitterPanel from "primevue/splitterpanel";
import Tab from "primevue/tab";
import TabList from "primevue/tablist";
import TabPanel from "primevue/tabpanel";
import TabPanels from "primevue/tabpanels";
import Tabs from "primevue/tabs";
import Toolbar from "primevue/toolbar";
import { onMounted, onUnmounted, ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Named sections replace upstream h5 wrappers so the page has one h1 and h2 sections.
defineOptions({ name: "PanelsDemo" });

const sections = [
    { value: "0", title: "Overview", body: "Panels group related content without leaving the current page." },
    { value: "1", title: "Details", body: "Collapsible containers keep long reference text out of the way until it is needed." },
    { value: "2", title: "Notes", body: "Tabs and accordions expose the same content with different navigation patterns." },
];

// Aura's default primary/success/warning/danger tokens are below 4.5:1 in this build.
const primarySolid = "!bg-emerald-700 !text-white";
const primaryText = "!text-emerald-700 dark:!text-emerald-300";
const primaryOutlined = "!text-emerald-700 !border-emerald-700 dark:!text-emerald-300 dark:!border-emerald-300";
const severityClasses = {
    success: "!bg-green-800 !text-white",
    warning: "!bg-amber-800 !text-white",
    danger: "!bg-red-700 !text-white",
};

const liveMessage = ref("No demo action yet.");
const credentials = ref({ username: "", password: "" });
const cardMenu = ref(null);

function runAction(name) {
    liveMessage.value = `${name} selected. No data was submitted.`;
}

const toolbarItems = [
    { label: "Save", icon: "pi pi-check", command: () => runAction("Save") },
    { label: "Update", icon: "pi pi-upload", command: () => runAction("Update") },
    { label: "Delete", icon: "pi pi-trash", command: () => runAction("Delete") },
    { label: "Home Page", icon: "pi pi-home", command: () => runAction("Home Page") },
];
const cardMenuItems = [
    { label: "Save", icon: "pi pi-fw pi-check", command: () => runAction("Card Save") },
    { label: "Update", icon: "pi pi-fw pi-refresh", command: () => runAction("Card Update") },
    { label: "Delete", icon: "pi pi-fw pi-trash", command: () => runAction("Card Delete") },
];

function toggleCardMenu(event) {
    cardMenu.value?.toggle(event);
}

// TieredMenu clears its focus target on Escape before restoring focus. Watch the
// popup removal and return focus to the SplitButton dropdown that opened it.
let splitFocusObserver = null;

function restoreSplitFocus(event) {
    if (event.key !== "Escape" || !(event.target instanceof Element)) return;
    const container = event.target.closest(".p-splitbutton");
    const trigger = container?.querySelector('button[aria-haspopup="true"]');
    if (!container?.querySelector(".p-tieredmenu-overlay") || !trigger) return;

    splitFocusObserver?.disconnect();
    splitFocusObserver = new MutationObserver(() => {
        if (container.querySelector(".p-tieredmenu-overlay")) return;
        splitFocusObserver?.disconnect();
        splitFocusObserver = null;
        trigger.focus();
    });
    splitFocusObserver.observe(container, { childList: true });
}

onMounted(() => document.addEventListener("keydown", restoreSplitFocus, true));
onUnmounted(() => {
    document.removeEventListener("keydown", restoreSplitFocus, true);
    splitFocusObserver?.disconnect();
});
</script>

<!-- Adapted from upstream Sakai Panels.vue with PrimeVue 5 slots and Tailwind utilities: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Panels.vue -->
<template>
    <section class="space-y-4" aria-labelledby="panels-heading">
        <header>
            <h1 id="panels-heading" tabindex="-1" class="text-2xl font-semibold">Panel</h1>
            <p class="mt-1 text-muted-color">
                Toolbars, collapsible sections, tabs, cards, dividers, and splitters. All actions stay on this page.
            </p>
            <p role="status" aria-live="polite" class="mt-2 text-sm text-emerald-800 dark:text-emerald-300">{{ liveMessage }}</p>
        </header>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-toolbar-heading">
            <h2 id="panels-toolbar-heading" class="mb-4 text-lg font-semibold">Toolbar</h2>
            <Toolbar aria-label="Panel demo actions" class="flex-wrap gap-2">
                <template #start>
                    <div class="flex flex-wrap items-center gap-2">
                        <Button label="New" icon="pi pi-plus" :class="primarySolid" @click="runAction('New')" />
                        <Button label="Open" icon="pi pi-folder-open" severity="secondary" @click="runAction('Open')" />
                        <span class="h-6 w-px bg-surface-300 dark:bg-surface-700" aria-hidden="true"></span>
                        <Button icon="pi pi-check" :class="severityClasses.success" aria-label="Confirm" @click="runAction('Confirm')" />
                        <Button icon="pi pi-trash" :class="severityClasses.warning" aria-label="Clear" @click="runAction('Clear')" />
                        <Button icon="pi pi-print" :class="severityClasses.danger" aria-label="Print" @click="runAction('Print')" />
                    </div>
                </template>
                <template #end>
                    <SplitButton
                        label="Options"
                        :model="toolbarItems"
                        :button-props="{ class: primarySolid }"
                        :menu-button-props="{ 'aria-label': 'More options', class: primarySolid }"
                        :pt="{ pcMenu: { item: { 'aria-level': null } } }"
                        append-to="self"
                        @click="runAction('Options')"
                    />
                </template>
            </Toolbar>
        </section>

        <div class="grid grid-cols-12 gap-4">
            <div class="col-span-12 space-y-4 md:col-span-6">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-accordion-heading">
                    <h2 id="panels-accordion-heading" class="mb-4 text-lg font-semibold">Accordion</h2>
                    <Accordion value="0">
                        <AccordionPanel v-for="section in sections" :key="section.value" :value="section.value">
                            <AccordionHeader>{{ section.title }}</AccordionHeader>
                            <AccordionContent>
                                <p class="m-0 leading-6">{{ section.body }}</p>
                            </AccordionContent>
                        </AccordionPanel>
                    </Accordion>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-tabs-heading">
                    <h2 id="panels-tabs-heading" class="mb-4 text-lg font-semibold">Tabs</h2>
                    <Tabs value="0">
                        <TabList>
                            <Tab v-for="section in sections" :key="section.value" :value="section.value" :class="primaryText">{{ section.title }}</Tab>
                        </TabList>
                        <TabPanels>
                            <TabPanel v-for="section in sections" :key="section.value" :value="section.value">
                                <p class="m-0 leading-6">{{ section.body }}</p>
                            </TabPanel>
                        </TabPanels>
                    </Tabs>
                </section>
            </div>

            <div class="col-span-12 space-y-4 md:col-span-6">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-panel-heading">
                    <h2 id="panels-panel-heading" class="mb-4 text-lg font-semibold">Toggleable panel</h2>
                    <Panel
                        header="Header"
                        toggleable
                        :toggle-button-props="{ id: 'panel-header-toggle', 'aria-label': 'Toggle panel content' }"
                    >
                        <p class="m-0 leading-6">A toggleable panel keeps supporting text available without filling the page.</p>
                    </Panel>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-fieldset-heading">
                    <h2 id="panels-fieldset-heading" class="mb-4 text-lg font-semibold">Fieldset</h2>
                    <Fieldset legend="Legend" toggleable>
                        <p class="m-0 leading-6">A toggleable fieldset groups related descriptive content in a semantic container.</p>
                    </Fieldset>
                </section>

                <Card>
                    <template #title>
                        <div class="flex items-center justify-between gap-2">
                            <h2 class="text-lg font-semibold">Card</h2>
                            <Button
                                icon="pi pi-plus"
                                variant="text"
                                aria-label="Card actions"
                                @click="toggleCardMenu"
                            />
                            <Menu
                                id="panel-card-menu"
                                ref="cardMenu"
                                :model="cardMenuItems"
                                :pt="{ item: { 'aria-level': null } }"
                                append-to="#overlay-target"
                                popup
                                class="w-44"
                            />
                        </div>
                    </template>
                    <template #content>
                        <p class="m-0 leading-6">Cards present a self-contained summary with its own optional actions.</p>
                    </template>
                </Card>
            </div>
        </div>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-divider-heading">
            <h2 id="panels-divider-heading" class="mb-4 text-lg font-semibold">Divider</h2>
            <div class="flex flex-col gap-6 md:flex-row md:items-stretch">
                <form class="w-full space-y-4 md:w-5/12" @submit.prevent="runAction('Login')">
                    <div>
                        <label class="mb-2 block text-sm font-medium" for="panel-username">Username</label>
                        <InputText id="panel-username" v-model="credentials.username" autocomplete="username" fluid />
                    </div>
                    <div>
                        <label class="mb-2 block text-sm font-medium" for="panel-password">Password</label>
                        <InputText id="panel-password" v-model="credentials.password" type="password" autocomplete="current-password" fluid />
                    </div>
                    <Button label="Login" type="submit" :class="primarySolid" />
                    <p class="text-sm text-muted-color">Demo only — credentials stay in this page.</p>
                </form>

                <Divider class="md:hidden"><span class="text-sm font-semibold">OR</span></Divider>
                <div class="hidden items-center md:flex md:w-2/12">
                    <Divider layout="vertical"><span class="text-sm font-semibold">OR</span></Divider>
                </div>

                <div class="w-full space-y-4 md:w-5/12">
                    <p class="m-0 leading-6">Dividers separate regions of a form from supporting explanation.</p>
                    <Divider align="center"><span class="text-sm font-semibold">Badge</span></Divider>
                    <p class="m-0 leading-6">Horizontal dividers can carry a label without adding another heading.</p>
                    <div class="flex items-center gap-3">
                        <Divider align="right" class="flex-1" />
                        <Button label="Button" icon="pi pi-search" variant="outlined" :class="primaryOutlined" @click="runAction('Search')" />
                    </div>
                    <p class="m-0 leading-6">The final region shows how an action can sit inside a divider.</p>
                </div>
            </div>
        </section>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="panels-splitter-heading">
            <h2 id="panels-splitter-heading" class="mb-4 text-lg font-semibold">Splitter</h2>
            <Splitter :sizes="[30, 70]" :pt="{ gutter: { 'aria-label': 'Resize panels' } }" class="mb-5 h-72">
                <SplitterPanel :min-size="10" class="flex items-center justify-center">Panel 1</SplitterPanel>
                <SplitterPanel>
                    <Splitter
                        :sizes="[30, 70]"
                        :pt="{ gutter: { 'aria-label': 'Resize nested panels' } }"
                        layout="vertical"
                        class="h-full"
                    >
                        <SplitterPanel :min-size="15" class="flex items-center justify-center">Panel 2</SplitterPanel>
                        <SplitterPanel :min-size="50" class="flex items-center justify-center">Panel 3</SplitterPanel>
                    </Splitter>
                </SplitterPanel>
            </Splitter>
        </section>
    </section>
</template>
