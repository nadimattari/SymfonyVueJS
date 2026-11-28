<script setup>
import Column from "primevue/column";
import Tree from "primevue/tree";
import TreeTable from "primevue/treetable";
import { ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Tree/TreeTable node data is local; the V1 starter has no /demo endpoints.
defineOptions({ name: "TreeDemo" });

const fileNodes = [
    {
        key: "0",
        label: "Documents",
        data: { name: "Documents", size: "—", type: "Folder" },
        children: [
            {
                key: "0-0",
                label: "Projects",
                data: { name: "Projects", size: "—", type: "Folder" },
                children: [
                    { key: "0-0-0", label: "Proposal.pdf", data: { name: "Proposal.pdf", size: "248 KB", type: "PDF" } },
                    { key: "0-0-1", label: "Budget.xlsx", data: { name: "Budget.xlsx", size: "96 KB", type: "Spreadsheet" } },
                ],
            },
            { key: "0-1", label: "Notes.txt", data: { name: "Notes.txt", size: "4 KB", type: "Text" } },
        ],
    },
    {
        key: "1",
        label: "Photos",
        data: { name: "Photos", size: "—", type: "Folder" },
        children: [
            { key: "1-0", label: "Coast.jpg", data: { name: "Coast.jpg", size: "1.2 MB", type: "Image" } },
            { key: "1-1", label: "Team.png", data: { name: "Team.png", size: "820 KB", type: "Image" } },
        ],
    },
    { key: "2", label: "Readme.md", data: { name: "Readme.md", size: "2 KB", type: "Text" } },
];

const treeSelection = ref(null);
const treeExpanded = ref({ "0": true });
const treeTableSelection = ref(null);
const treeTableExpanded = ref({ "0": true });

// PrimeVue's icon-only node toggles have no accessible name; passthrough names them.
// https://primevue.dev/llms/components/tree.md and /treetable.md
function toggleLabel(label, expanded) {
    return `${expanded ? "Collapse" : "Expand"} ${label ?? "node"}`;
}
const treePt = {
    rootChildren: { "aria-multiselectable": "true" },
    nodeToggleButton: ({ context }) => ({
        "aria-label": toggleLabel(context.node.label, context.expanded),
    }),
    pcNodeCheckbox: ({ context }) => ({
        input: { "aria-label": `Select ${context.node.label}` },
    }),
};
// TreeTable's column PT context has no `expanded`, so read it from the model.
const treeTableColumnPt = {
    nodeToggleButton: ({ context }) => ({
        "aria-label": toggleLabel(context.node.data?.name, treeTableExpanded.value[context.node.key]),
    }),
    pcNodeCheckbox: ({ context }) => ({
        input: { "aria-label": `Select ${context.node.data?.name}` },
    }),
};
// PrimeVue emits aria-checked on a row whose role is "row", where ARIA forbids it.
// The fixed table width needs a named, focusable scroller at narrow widths.
const treeTablePt = {
    row: { "aria-checked": null },
    tableContainer: {
        tabindex: "0",
        role: "region",
        "aria-label": "File system table, scrollable",
    },
};
</script>

<!-- Adapted from upstream Sakai Tree.vue with inline fixtures: https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/Tree.vue -->
<template>
    <section class="space-y-4" aria-labelledby="tree-heading">
        <header>
            <h1 id="tree-heading" tabindex="-1" class="text-2xl font-semibold">Tree</h1>
            <p class="mt-1 text-muted-color">
                Hierarchical file samples with checkbox selection in a tree and a tree table.
            </p>
        </header>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="tree-basic-heading">
            <h2 id="tree-basic-heading" class="mb-4 text-lg font-semibold">File tree</h2>
            <Tree
                v-model:expanded-keys="treeExpanded"
                v-model:selection-keys="treeSelection"
                :value="fileNodes"
                :pt="treePt"
                aria-label="File tree with checkbox selection"
                selection-mode="checkbox"
                class="max-w-lg"
            />
        </section>

        <section class="rounded-border border border-surface bg-surface-0 p-4 dark:bg-surface-900" aria-labelledby="tree-table-heading">
            <h2 id="tree-table-heading" class="mb-4 text-lg font-semibold">TreeTable</h2>
            <TreeTable
                v-model:expanded-keys="treeTableExpanded"
                v-model:selection-keys="treeTableSelection"
                :value="fileNodes"
                :pt="treeTablePt"
                :table-props="{
                    'aria-label': 'File system with checkbox selection',
                    'aria-multiselectable': 'true',
                }"
                selection-mode="checkbox"
                table-style="min-width: 36rem"
            >
                <template #header> FileSystem </template>
                <Column field="name" header="Name" expander :pt="treeTableColumnPt" style="width: 46%" />
                <Column field="size" header="Size" style="width: 27%" />
                <Column field="type" header="Type" style="width: 27%" />
            </TreeTable>
        </section>
    </section>
</template>
