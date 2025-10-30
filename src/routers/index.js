import { createMemoryHistory, createRouter } from "vue-router";

import HomeView from "@/components/HomeView.vue";
import LayoutView from "@/components/LayoutView.vue";

const routes = [
  { path: "/", component: HomeView },
  { path: "/layout", component: LayoutView },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
