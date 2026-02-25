import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useSession = defineStore("session", () => {
  const session = ref({
    user: {
      id: null,
      email: null,
      website: null,
    },
  });
  return { session };
});
