<script setup>
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import { computed, nextTick, ref } from "vue";

// PrimeVue 5 components are imported per view: https://primevue.org/vite/#verify
// Static demo only: credentials stay in local state and are never submitted.
defineOptions({ name: "AuthLoginDemo" });

const username = ref("");
const password = ref("");
const submitted = ref(false);
const feedback = ref("");

const usernameInvalid = computed(() => submitted.value && username.value.trim() === "");
const passwordInvalid = computed(() => submitted.value && password.value === "");

function signIn() {
    submitted.value = true;
    feedback.value = "";

    if (usernameInvalid.value || passwordInvalid.value) {
        return;
    }

    feedback.value = "Demo only — no credentials were sent and no account was accessed.";
}

// PrimeVue swaps the icon slot when the mask toggles; restore focus to the
// replacement button so keyboard users do not lose their place in the form.
async function togglePassword(callback) {
    callback();
    await nextTick();
    document.getElementById("login-password-toggle")?.focus();
}
</script>

<template>
    <div class="flex min-h-[60vh] items-center justify-center py-8">
        <div
            class="w-full max-w-[34rem] rounded-[2rem] bg-surface-0 p-8 ring-1 ring-surface-200 dark:bg-surface-900 dark:ring-surface-700 sm:p-12"
        >
            <div class="mb-8 text-center">
                <span
                    class="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-700 text-2xl text-emerald-800 dark:border-emerald-300 dark:text-emerald-200"
                    aria-hidden="true"
                >
                    <i class="pi pi-user" aria-hidden="true"></i>
                </span>
                <h1 id="login-heading" tabindex="-1" class="mb-4 text-3xl font-medium text-surface-900 dark:text-surface-0">
                    Welcome to PrimeLand!
                </h1>
                <p class="font-medium text-muted-color">Sign in to continue</p>
            </div>

            <form novalidate @submit.prevent="signIn">
                <div class="mb-8">
                    <label for="login-username" class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0">
                        Username
                    </label>
                    <InputText
                        id="login-username"
                        v-model="username"
                        type="text"
                        autocomplete="username"
                        placeholder="Username"
                        class="w-full"
                        :invalid="usernameInvalid"
                        :aria-invalid="usernameInvalid"
                        :aria-describedby="usernameInvalid ? 'login-username-error' : undefined"
                    />
                    <small
                        v-if="usernameInvalid"
                        id="login-username-error"
                        class="mt-1 block text-red-700 dark:text-red-300"
                        role="alert"
                    >
                        Enter your username.
                    </small>
                </div>

                <div class="mb-8">
                    <label for="login-password" class="mb-2 block text-xl font-medium text-surface-900 dark:text-surface-0">
                        Password
                    </label>
                    <Password
                        v-model="password"
                        input-id="login-password"
                        append-to="#overlay-target"
                        placeholder="Password"
                        :feedback="false"
                        toggle-mask
                        fluid
                        :invalid="passwordInvalid"
                        :input-props="{
                            autocomplete: 'current-password',
                            'aria-expanded': null,
                            'aria-haspopup': null,
                            'aria-describedby': passwordInvalid ? 'login-password-error' : undefined,
                        }"
                    >
                        <template #unmaskicon="{ toggleCallback }">
                            <button
                                id="login-password-toggle"
                                type="button"
                                class="inline-flex h-8 w-8 items-center justify-center rounded text-emerald-800 dark:text-emerald-200"
                                aria-label="Show password"
                                @click="togglePassword(toggleCallback)"
                            >
                                <i class="pi pi-eye" aria-hidden="true"></i>
                            </button>
                        </template>
                        <template #maskicon="{ toggleCallback }">
                            <button
                                id="login-password-toggle"
                                type="button"
                                class="inline-flex h-8 w-8 items-center justify-center rounded text-emerald-800 dark:text-emerald-200"
                                aria-label="Hide password"
                                @click="togglePassword(toggleCallback)"
                            >
                                <i class="pi pi-eye-slash" aria-hidden="true"></i>
                            </button>
                        </template>
                    </Password>
                    <small
                        v-if="passwordInvalid"
                        id="login-password-error"
                        class="mt-1 block text-red-700 dark:text-red-300"
                        role="alert"
                    >
                        Enter your password.
                    </small>
                </div>

                <p
                    v-if="feedback"
                    id="login-feedback"
                    class="mb-4 text-sm text-emerald-800 dark:text-emerald-200"
                    role="status"
                >
                    {{ feedback }}
                </p>

                <Button
                    type="submit"
                    label="Sign In"
                    class="w-full !bg-emerald-700 !text-white"
                />
            </form>
        </div>
    </div>
</template>
