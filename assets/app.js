import Aura          from "@primeuix/themes/aura";
import PrimeVue      from "primevue/config";
import { createApp } from "vue";

import ConfirmationService from "primevue/confirmationservice";
import ToastService        from "primevue/toastservice";

import App    from "./App.vue";
import router from "./router";

import "./styles/tailwind.css";
import "./styles/app.css";

const app = createApp(App);

app.use(router);
app.use(PrimeVue, {
    // PrimeVue config source: https://github.com/primefaces/primevue/blob/master/packages/core/src/config/index.js
    license: globalThis.PRIMEUI_LICENSE_KEY ?? "",
    csp    : { nonce: globalThis.PRIMEVUE_CSP_NONCE || undefined },
    theme  : {
        preset : Aura,
        options: {
            darkModeSelector: ".p-dark",
        },
    },
});

app.use(ConfirmationService);
app.use(ToastService);

app.mount("#app");
