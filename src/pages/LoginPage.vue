<template>
  <div class="flex-1 w-full h-full flex justify-center">
    <div class="w-2/5">
      <img src="/images/register.png" alt="" />
    </div>
    <form
      class="w-2/5 flex flex-col h-11/12 justify-between bg-fuchsia-100 rounded-lg shadow p-4"
      @submit.prevent="handleLogin"
    >
      <h1
        class="text-center text-fuchsia-900 uppercase font-extrabold text-2xl"
      >
        Cadastre e comece a controlar
      </h1>
      <div class="flex flex-col gap-4">
        <InputComponent
          v-model="name"
          @update:modelValue="
            (val) => {
              nameError = /^[A-Za-zÀ-ÿ]{2,}(?:\s+[A-Za-zÀ-ÿ]{2,})+$/.test(val)
                ? null
                : 'Dígite seu nome completo';
            }
          "
          v-model:error="nameError"
          placeholder="Nome Complato"
          type="text"
          required
        >
          <template #prepend>
            <div class="h-full flex items-center px-2">
              <span class="material-icons text-fuchsia-500">person</span>
            </div>
          </template>
        </InputComponent>
        <InputComponent
          v-model="email"
          placeholder="Email"
          @update:modelValue="
            (val) => {
              emailError = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)
                ? null
                : 'Dígite um email válido';
            }
          "
          type="email"
          :error="emailError"
          required
        >
          <template #prepend>
            <div class="h-full flex items-center px-2">
              <span class="material-icons text-fuchsia-500">email</span>
            </div>
          </template>
        </InputComponent>
        <InputComponent
          v-model="password"
          placeholder="Senha"
          @update:modelValue="validePOassword"
          :type="showPass ? 'text' : 'password'"
          :error="passwordError"
          required
        >
          <template #prepend>
            <div class="h-full flex items-center px-2">
              <span class="material-icons text-fuchsia-500">lock</span>
            </div>
          </template>

          <template #append>
            <IconButtonComponent type="button" @click="showPass = !showPass">
              <span class="material-icons">{{
                showPass ? "visibility_off" : "visibility"
              }}</span>
            </IconButtonComponent>
          </template>
        </InputComponent>
        <InputComponent
          v-model="confirm_password"
          placeholder="Confirme a senha"
          @update:modelValue="
            (val) => {
              confirm_passwordError =
                val == password ? null : 'As senhs não são iguais';
            }
          "
          :type="showPassConf ? 'text' : 'password'"
          :error="confirm_passwordError"
          required
        >
          <template #prepend>
            <div class="h-full flex items-center px-2">
              <span class="material-icons text-fuchsia-500">lock</span>
            </div>
          </template>
          <template #append>
            <IconButtonComponent
              type="button"
              @click="showPassConf = !showPassConf"
            >
              <span class="material-icons">{{
                showPassConf ? "visibility_off" : "visibility"
              }}</span>
            </IconButtonComponent>
          </template>
        </InputComponent>
        <ButtonComponent type="submit">Continuar</ButtonComponent>
      </div>
      <div>
        <div class="relative mb-10 w-full border-b border-2 border-fuchsia-500">
          <div
            class="p-2 bg-fuchsia-100 absolute left-2/4 -translate-x-2/4 -top-5.5"
          >
            ou
          </div>
        </div>
        <ButtonComponent
          class="w-full flex items-center justify-center gap-2 bg-red-500"
          type="button"
        >
          <GoogleIcon />
          <span>Cadastrar com Google</span>
        </ButtonComponent>
      </div>
    </form>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { supabase } from "@/boot/supabase";
import InputComponent from "@/components/InputComponent.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";
import IconButtonComponent from "@/components/IconButtonComponent.vue";
import GoogleIcon from "@/components/GoogleIcon.vue";

const loading = ref(false);
const name = ref("");
const email = ref("");
const password = ref("");
const confirm_password = ref("");
const showPass = ref(false);
const showPassConf = ref(false);
const nameError = ref("");
const emailError = ref("");
const passwordError = ref("");
const confirm_passwordError = ref("");

const handleLogin = async () => {
  try {
    loading.value = true;
    const { data, error } = await supabase.auth.signUp({
      displayName: name.value,
      email: email.value,
      password: password.value,
      options: {
        emailRedirectTo: "http://localhost:5173/register",
      },
    });
    if (error) throw error;
    alert("Check your email for the login link!");
  } catch (error) {
    if (error instanceof Error) {
      alert(error.message);
    }
  } finally {
    loading.value = false;
  }
};
function validePOassword(val) {
  //número
  if (!/[0-9]/g.test(val) && !passwordError.value.includes("número"))
    passwordError.value += "A senha precisa ter ao menos um número </br>";
  if (/[0-9]/g.test(val) && passwordError.value.includes("número"))
    passwordError.value = passwordError.value.replace(
      "A senha precisa ter ao menos um número </br>",
      "",
    );

  //minúscula
  if (!/[a-z]/g.test(val) && !passwordError.value.includes("letra minúscula"))
    passwordError.value +=
      "A senha precisa ter ao menos uma letra minúscula </br>";
  if (/[a-z]/g.test(val) && passwordError.value.includes("letra minúscula"))
    passwordError.value = passwordError.value.replace(
      "A senha precisa ter ao menos uma letra minúscula </br>",
      "",
    );

  //maiúscula
  if (!/[A-Z]/g.test(val) && !passwordError.value.includes("letra maiúscula"))
    passwordError.value +=
      "A senha precisa ter ao menos uma letra maiúscula </br>";
  if (/[A-Z]/g.test(val) && passwordError.value.includes("letra maiúscula"))
    passwordError.value = passwordError.value.replace(
      "A senha precisa ter ao menos uma letra maiúscula </br>",
      "",
    );

  //caractere especial
  if (
    !/[!@#$%^&*(),.?":{}|<>+=-_]/g.test(val) &&
    !passwordError.value.includes("caractere especial")
  )
    passwordError.value +=
      "A senha precisa ter ao menos um caractere especial </br>";
  if (
    /[!@#$%^&*(),.?":{}|<>+=-_]/g.test(val) &&
    passwordError.value.includes("caractere especial")
  )
    passwordError.value = passwordError.value.replace(
      "A senha precisa ter ao menos um caractere especial </br>",
      "",
    );

  //tamanho
  if (val.length < 8 && !passwordError.value.includes("caracteres"))
    passwordError.value += "A senha precisa ter ao menos 8 caracteres </br>";
  if (val.length >= 8 && passwordError.value.includes("caracteres"))
    passwordError.value = passwordError.value.replace(
      "A senha precisa ter ao menos 8 caracteres </br>",
      "",
    );
}
</script>
