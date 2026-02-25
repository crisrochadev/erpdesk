<template>
  <div class="h-screen w-screen">
    <div class="w-full flex items-center justify-between px-2 h-8">
      <a
        href="/"
        class="font-extrabold text-fuchsia-500 hover:text-fuchsia-800 cursor-pointer"
        >ERPDesk</a
      >
      <div class="flex items-center">
        <a
          class="text-uppercase uppercase font-bold cursor-pointer text-sm text-fuchsia-500 p-2 rounded hover:bg-fuchsia-500 hover:text-white"
          href="/login"
          >Entrar</a
        >
      </div>
    </div>
    <div class="w-full h-[calc(100%-2rem)] flex flex-col">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss" scoped></style>
