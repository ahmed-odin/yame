<script setup>
import { RouterLink, createWebHistory, useRoute } from 'vue-router';
  import { RouterView } from 'vue-router';
  import { Icon } from "@iconify/vue";
  import { ref } from 'vue';
  import navbar from './navbar.vue';
  const sidebar=ref([
    {
      title:"Main",
      children:[
        {title:"Dashboard", 
          Icon:"mdi:view-dashboard-outline",
          path:"/dashboard"
        },
        
        {
          title:"Devices",
          Icon:"mdi:devices",
          path:"/Device"
        },
        {
          title:"Drives",
          Icon:"icon-park-outline:every-user",
          path:"/drives"
        },
        {
          title:"Expenses",
          Icon:"qlementine-icons:pages-last-16",
          path:"/Expenses",
        },
        {
          title:"Documents",
          Icon:"material-symbols:perm-media",
          path:"/Documents",
        },
        {
          title:"tyers",
          Icon:"material-symbols:circle-outline",
          path:"/tyers",
        },
        {
          title:"Geafence",
          Icon:"mingcute:map-fill",
          path:"/Geafence",
        },
        {
          title:"tenats",
          Icon:"icon-park-outline:every-user",
          path:"/tenats",
        },
        {
          title:"users",
          Icon:"mdi:account-multiple-outline",
          path:"/users",
        }
      ],
    
    },
  ]);

</script>
<template>
  
  <div class="w-72 h-screen bg-slate-300 border- items-center  fixed flex flex-col ">
    <img class="w-28 mt-5" src="/src/assets/images/logo.png" alt="">
    <div v-for="item in sidebar" :key="item.title"  class="w-full flex flex-col px-4 mt-6" >
      <p class="text-white flex font-bold items-center cursor-pointer justify-between px-2 ml-6 h-12 rounded-2xl bg-[#e8231c]">{{ item.title }} <Icon icon="oui:arrow-down" class="mt-1 mr-2" />  </p>
     <div v-for="child in item.children" :key="child.title" class="mt-4"> 
      <RouterLink :to="child.path" class="flex items-center w-[85%] gap-3 px-2  text-2xl text-black ml-11 rounded-lg hover:bg-gray-500">
        <Icon class="text-[26px]" :icon="child.Icon"/>
        <p class="text-[16px] font-sans " >{{ child.title }}</p>
      </RouterLink>
     </div>
     
    </div>
  </div>
</template>