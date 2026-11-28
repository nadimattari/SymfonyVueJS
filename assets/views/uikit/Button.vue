<script setup>
import Button from "primevue/button";
import ButtonGroup from "primevue/buttongroup";
import SplitButton from "primevue/splitbutton";
import { onMounted, onUnmounted, ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Button icon placement is slot order and `link` replaces v3's p-button-link: https://primevue.org/button/#icons
defineOptions({ name: "ButtonDemo" });

// Aura's default success/info/help/danger tokens are below 4.5:1 with white text.
const severityStyles = {
    primary: { solid: "!bg-emerald-700 !text-white", text: "!text-emerald-700 dark:!text-emerald-300" },
    secondary: { solid: "", text: "" },
    success: { solid: "!bg-green-800 !text-white", text: "!text-green-800 dark:!text-green-300" },
    info: { solid: "!bg-sky-800 !text-white", text: "!text-sky-800 dark:!text-sky-300" },
    warning: { solid: "!bg-amber-800 !text-white", text: "!text-amber-800 dark:!text-amber-300" },
    help: { solid: "!bg-purple-800 !text-white", text: "!text-purple-800 dark:!text-purple-300" },
    danger: { solid: "!bg-red-700 !text-white", text: "!text-red-700 dark:!text-red-300" },
    contrast: { solid: "", text: "" },
};
const severities = [
    { label: "Primary", severity: undefined, ...severityStyles.primary },
    { label: "Secondary", severity: "secondary", ...severityStyles.secondary },
    { label: "Success", severity: "success", ...severityStyles.success },
    { label: "Info", severity: "info", ...severityStyles.info },
    { label: "Warning", severity: "warning", ...severityStyles.warning },
    { label: "Help", severity: "help", ...severityStyles.help },
    { label: "Danger", severity: "danger", ...severityStyles.danger },
    { label: "Contrast", severity: "contrast", ...severityStyles.contrast },
];
const iconButtons = [
    { label: "Check", icon: "pi pi-check", severity: undefined, solid: severityStyles.primary.solid },
    { label: "Bookmark", icon: "pi pi-bookmark", severity: "secondary", solid: severityStyles.secondary.solid },
    { label: "Search", icon: "pi pi-search", severity: "success", solid: severityStyles.success.solid },
    { label: "User", icon: "pi pi-user", severity: "info", solid: severityStyles.info.solid },
    { label: "Notifications", icon: "pi pi-bell", severity: "warning", solid: severityStyles.warning.solid },
    { label: "Favourite", icon: "pi pi-heart", severity: "help", solid: severityStyles.help.solid },
    { label: "Close", icon: "pi pi-times", severity: "danger", solid: severityStyles.danger.solid },
];
const menuItems = [
    { label: "Update", icon: "pi pi-refresh" },
    { label: "Delete", icon: "pi pi-times" },
    { separator: true },
    { label: "Home", icon: "pi pi-home" },
];
const loading = ref([false, false, false, false]);

function load(index) {
    loading.value[index] = true;
    setTimeout(() => {
        loading.value[index] = false;
    }, 1000);
}

// PrimeVue's TieredMenu clears its focus target before restoring focus on Escape.
// Watch the popup removal and return focus to the dropdown trigger that opened it.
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

<!-- Adapted from upstream Sakai Button.vue; repeated variants are generated from local data and use PrimeVue 5's slot-order icons: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Button.vue -->
<template>
    <section class="space-y-4" aria-labelledby="button-heading">
        <header>
            <h1 id="button-heading" tabindex="-1" class="text-2xl font-semibold">Button</h1>
            <p class="mt-1 text-muted-color">
                PrimeVue button variants. These demo controls do not submit data.
            </p>
        </header>

        <div class="grid grid-cols-12 gap-4">
            <div class="col-span-12 space-y-4 md:col-span-6">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-default-heading">
                    <h2 id="button-default-heading" class="mb-4 text-lg font-semibold">Default</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button label="Submit" :class="severityStyles.primary.solid" />
                        <Button label="Disabled" severity="secondary" disabled />
                        <Button label="Link" link :class="severityStyles.primary.text" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-severity-heading">
                    <h2 id="button-severity-heading" class="mb-4 text-lg font-semibold">Severities</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in severities" :key="item.label" :label="item.label" :severity="item.severity" :class="item.solid" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-text-heading">
                    <h2 id="button-text-heading" class="mb-4 text-lg font-semibold">Text</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in severities" :key="item.label" :label="item.label" :severity="item.severity" text :class="item.text" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-outlined-heading">
                    <h2 id="button-outlined-heading" class="mb-4 text-lg font-semibold">Outlined</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in severities" :key="item.label" :label="item.label" :severity="item.severity" outlined :class="item.text" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-group-heading">
                    <h2 id="button-group-heading" class="mb-4 text-lg font-semibold">Button Group</h2>
                    <ButtonGroup>
                        <Button label="Save" :class="severityStyles.primary.solid" />
                        <Button label="Delete" severity="danger" :class="severityStyles.danger.solid" />
                        <Button label="Cancel" severity="secondary" />
                    </ButtonGroup>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-split-heading">
                    <h2 id="button-split-heading" class="mb-4 text-lg font-semibold">SplitButton</h2>
                    <div class="flex flex-wrap gap-2">
                        <SplitButton
                            v-for="item in severities"
                            :key="item.label"
                            :label="item.label"
                            :model="menuItems"
                            :severity="item.severity"
                            append-to="self"
                            :button-props="{ class: item.solid }"
                            :menu-button-props="{ class: item.solid, 'aria-label': `${item.label} options` }"
                            :pt="{ pcMenu: { item: { 'aria-level': null } } }"
                        />
                    </div>
                </section>
            </div>

            <div class="col-span-12 space-y-4 md:col-span-6">
                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-icons-heading">
                    <h2 id="button-icons-heading" class="mb-4 text-lg font-semibold">Icons</h2>
                    <div class="flex flex-wrap items-center gap-2">
                        <Button aria-label="Profile" :class="severityStyles.primary.solid">
                            <i class="pi pi-user" aria-hidden="true"></i>
                            <span>Profile</span>
                        </Button>
                        <Button aria-label="Save bookmark" :class="severityStyles.primary.solid">
                            <span>Save</span>
                            <i class="pi pi-bookmark" aria-hidden="true"></i>
                        </Button>
                        <Button icon-only aria-label="Search" severity="secondary">
                            <i class="pi pi-search" aria-hidden="true"></i>
                        </Button>
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-raised-heading">
                    <h2 id="button-raised-heading" class="mb-4 text-lg font-semibold">Raised</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in severities" :key="item.label" :label="item.label" :severity="item.severity" raised :class="item.solid" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-rounded-heading">
                    <h2 id="button-rounded-heading" class="mb-4 text-lg font-semibold">Rounded</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in severities" :key="item.label" :label="item.label" :severity="item.severity" rounded :class="item.solid" />
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-rounded-icons-heading">
                    <h2 id="button-rounded-icons-heading" class="mb-4 text-lg font-semibold">Rounded Icons</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button v-for="item in iconButtons" :key="item.label" icon-only rounded :aria-label="item.label" :severity="item.severity" :class="item.solid">
                            <i :class="item.icon" aria-hidden="true"></i>
                        </Button>
                    </div>
                </section>

                <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="button-loading-heading">
                    <h2 id="button-loading-heading" class="mb-4 text-lg font-semibold">Loading</h2>
                    <div class="flex flex-wrap gap-2">
                        <Button type="button" label="Search" :loading="loading[0]" :class="severityStyles.primary.solid" @click="load(0)" />
                        <Button type="button" label="Search" :loading="loading[1]" :class="severityStyles.primary.solid" @click="load(1)">
                            <span>Search</span>
                            <i v-if="!loading[1]" class="pi pi-search" aria-hidden="true"></i>
                            <i v-else class="pi pi-spinner pi-spin" aria-hidden="true"></i>
                        </Button>
                        <Button type="button" icon-only aria-label="Search" :loading="loading[2]" :class="severityStyles.primary.solid" @click="load(2)">
                            <i class="pi pi-search" aria-hidden="true"></i>
                        </Button>
                        <Button type="button" icon-only aria-label="Refresh" :loading="loading[3]" :class="severityStyles.primary.solid" @click="load(3)">
                            <i class="pi pi-refresh" aria-hidden="true"></i>
                        </Button>
                    </div>
                </section>
            </div>
        </div>
    </section>
</template>
