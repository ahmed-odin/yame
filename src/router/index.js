import { createRouter, createWebHashHistory } from "vue-router";
import login from '../pages/login.vue'
import dashboard from "../pages/dashboard.vue";
import devices from "../pages/devices.vue";
const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
      {
        path: '/',
        component: login,
      },
      {
        
        path: '/dashboard',  
        component: dashboard, 
      },
      {
        path:'/Device',
        component: devices, 
      }
    ]
})

export default router