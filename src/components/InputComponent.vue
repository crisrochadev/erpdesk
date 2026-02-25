<template>
  <label class="w-full">
    <div class="p-1 text-fuchsia-600 text-xs uppercase font-bold">
      {{ label }}
    </div>
    <div
      :class="[
        error ? 'border-red-400  error' : 'border-fuchsia-400 ',
        'input-group w-full flex items-center justify-between h-10 border-2 rounded placeholder:text-fuchsia-300 text-gray-700 focus:outline-fuchsia-600',
      ]"
      class=""
    >
      <div><slot name="prepend"></slot></div>
      <input
        @click="(e) => emit('onClick', e)"
        @change="(e) => emit('onChange', e)"
        @focus="(e) => emit('onFocus', e)"
        @input="(e) => emit('onInput', e)"
        :required="required"
        class="border-none focus:outline-none p-2 flex-1 h-full"
        :type="type"
        :placeholder="placeholder"
        v-model="model"
      />
      <div><slot name="append"></slot></div>
    </div>
    <div
      v-if="error"
      class="text-red-600 font-bold text-xs flex items-center gap-1 mt-2"
    >
      <span class="material-icons" style="font-size: 16px">error</span>
      <div v-html="error"></div>
    </div>
  </label>
</template>

<script setup>
import { computed, defineModel } from "vue";

const model = defineModel();
const props = defineProps([
  "placeholder",
  "label",
  "type",
  "required",
  "error",
]);
const emit = defineEmits([
  "update:placehoder",
  "update:type",
  "update:label",
  "update:required",
  "update:error",
  "onChange",
  "onClick",
  "onFocus",
  "onInput",
]);

const placeholder = computed({
  get: () => props.placeholder,
  set: (val) => emit("update:placeholder", val),
});
const label = computed({
  get: () => props.label,
  set: (val) => emit("update:label", val),
});
const type = computed({
  get: () => props.type,
  set: (val) => emit("update:type", val),
});
const required = computed({
  get: () => props.required,
  set: (val) => emit("update:required", val),
});
const error = computed({
  get: () => props.error,
  set: (val) => emit("update:error", val),
});
</script>

<style scoped>
.input-group:has(input:focus) {
  box-shadow: -2px 2px 10px var(--color-fuchsia-300);
}
.input-group.error:has(input:focus) {
  box-shadow: -2px 2px 10px var(--color-red-300);
}
</style>
