import { createRouter, createWebHistory } from "vue-router";
import Home from "./views/Home.vue";
import LineUp from "./views/LineUp.vue";
import Info from "./views/Info.vue";
import Contact from "./views/Contact.vue";

const routes = [
  { path: "/:pathMatch(.*)*", name: "Home", component: Home },
  // {
  //   path: "/lineup",
  //   name: "LineUp",
  //   component: LineUp,
  // },
  // { path: "/info", name: "Info", component: Info },
  // { path: "/contact", name: "Contact", component: Contact },
  // {
  //   path: "/tickets",
  //   name: "Tickets",
  //   beforeEnter() {
  //     window.location.href = "https://buytickets.at/radioactivelemon/2209749";
  //   },
  // },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
