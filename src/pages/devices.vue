<script setup>
import navbar from "../components/layout/navbar.vue";
import Input from "../components/common/input.vue";
import { Icon } from "@iconify/vue";
import Button from "../components/common/button.vue";
</script>
<template>
  <div class="flex flex-col  items-center mt-4">
    <navbar title="Devices" iconName="mdi:devices"/>
  </div>
  <div class="w-[90%] h-[75px] ml-[5%] flex justify-between items-center  bg-slate-200 mt-6 rounded-lg">
    <div class="flex w-full item-center justify-start px-4 py-3">
      <Input IconName="ic:baseline-search" IconName2="lucide:list-filter" placeholder="Search for..." bgColor="bg-slate-300" width="500px"/>
    </div>
    <div class="flex gap-7 px-7"> 
      <Button width="100px" height="50px" borderRadius="5px" label="Add Device" class="hover:bg-red-500"/>
      <icon icon="lucide:list-filter" class="text-4xl mt-1"/>
    </div>
  </div>
</template>