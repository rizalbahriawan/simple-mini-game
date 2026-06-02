import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Whacamole from '../views/Whacamole.vue'
import DefaultLayout from '../views/layout/DefaultLayout.vue'


const routes = [
  {
    path: "/",
    name: "DefaultLayout",
    component: DefaultLayout,
    children: [
      {
        path: "/",
        name: "Dashboard",
        component: Dashboard,
      },
      {
        path: "/whac-a-mole",
        name: "whac-a-mole",
        component: Whacamole,
      },
    ]
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
