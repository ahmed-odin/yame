<script setup>
  const props=defineProps({
    title:{
      type:String,
      default:'Dashboard'
    },
    iconName:{
      type:String,
      
    },
    title2:{
      type:String,
    },
    IconName2:{
      type:String,
      default:'subway:massage-1',
    }
  })
  import { Icon } from '@iconify/vue';
</script>
<template>
  <div class="w-[90%] h-28 flex bg-slate-300 justify-between rounded-lg ">
    <div class="flex mt-10 gap-2 ml-6">
      <Icon :icon="props.iconName" class="text-3xl "/>
      <p class="text-[20px]" >{{props.title}}</p>
      <p class="text-[20px]">{{ props.title2 }}</p>
    </div>
    <div class="mt-6 mr-7  gap-2 items-center flex px-2 h-14 w-56 bg-slate-200">
      <Icon  :icon='props.IconName2' class="text-2xl text-[#e76200]"/>
      <p class="text-[#e76200] ml-0.5">30!</p>
      <img src="/src/assets/images/Avatar.png" class="w-11" alt="">
      <div class="flex flex-col w-full">
        <h1 class="text-black" >Welcome Back</h1>
        <p class="text-black text-[12px]">Admin</p>
      </div>
    </div>
  </div>
</template>
