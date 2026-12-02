<script setup>
import { onUnmounted, ref } from "vue";
import { useRouter }        from "vue-router";

import { createRouteAnnouncer } from "./router/accessibility.js";

const announcement = ref("");
const router       = useRouter();
const announce     = createRouteAnnouncer((message) => {
    announcement.value = message;
});
const stopAnnouncing = router.afterEach(announce);

onUnmounted(stopAnnouncing);
</script>

<!-- Upstream Sakai keeps the root component minimal and delegates chrome to the router. Source: https://github.com/primefaces/sakai-vue/blob/master/src/App.vue -->
<template>
    <RouterView />
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">{{ announcement }}</p>
</template>
