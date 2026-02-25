import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../pages/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "public",
      component: () => import("../layouts/PublicLayout.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: () => import("../pages/HomeView.vue"),
        },
        {
          path: "login",
          name: "login",
          component: () => import("../pages/LoginPage.vue"),
        },
        {
          path: "register",
          name: "register",
          component: () => import("../pages/RegisterPage.vue"),
        },
      ],
    },
  ],
});

export default router;
