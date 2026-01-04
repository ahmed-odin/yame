<script setup>
import { Icon } from "@iconify/vue";
const props=defineProps({
  title:{
    type:String,
  },
  Number:{
    type:String,
  },
  iconName:{
    type:String,
  }
})
</script>
<template>
  <div class="w-64 h-20 rounded-md bg-slate-400 flex justify-between px-4 py-3">
    <div class="flex flex-col gap-1">
      <h3>{{ props.title }}</h3>
      <p>{{ props.Number }}</p>
    </div>
    <Icon :icon="props.iconName" class="text-4xl mt-1"/>
  </div>
</template>