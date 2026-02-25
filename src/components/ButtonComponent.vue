<template>
  <button
    class="px-4 py-3 uppercase font-bold transition-all text-sm text-white bg-fuchsia-500 active:bg-fucshia-800 rounded shadow-md cursor-pointer hover:bg-fuchsia-700"
  >
    <slot />
  </button>
</template>

<style scoped>
.input-group:has(input:focus) {
  box-shadow: -2px 2px 10px var(--color-fuchsia-300);
}
</style>
