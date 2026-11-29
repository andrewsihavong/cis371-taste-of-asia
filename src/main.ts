import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import "vuetify/styles";
import App from "./App.vue";
import Home from "./views/Home.vue";
import Menu from "./views/Menu.vue";
import Favorites from "./views/Favorites.vue";
import Reservations from "./views/Reservations.vue";
import Login from "./views/Login.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/menu", component: Menu },
  { path: "/favorites", component: Favorites },
  { path: "/reservations", component: Reservations },
  { path: "/login", component: Login },
];

const myRouter = createRouter({
  history: createWebHashHistory(),
  routes: routes,
});

const vuetify = createVuetify({
  components,
  directives,
});
createApp(App).use(myRouter).use(vuetify).mount("#app");