<script setup>
import { RouterView, useRoute } from "vue-router";
import Sidebar from "./components/layout/sidebar.vue";

const route = useRoute();
</script>

<template>
  <div class="flex h-screen w-full">
    <Sidebar v-if="route.path !== '/'" />
    
    <div :class="['flex-1 overflow-auto', route.path !== '/' ? 'ml-72 ' : '']">
      <RouterView />
    </div>
  </div>
</template>