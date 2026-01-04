<script setup>
import navbar from "../components/layout/navbar.vue";
import { Icon } from "@iconify/vue";
import cards from "../components/layout/cards.vue";
</script>
<template>
  <div class="flex flex-col  items-center mt-4">
     <navbar  icon-name="mdi:view-dashboard-outline"/>
  </div>
  <div class="w-[90%] h-[50px] ml-[5%] items-center justify-center  bg-slate-200 mt-6 rounded-lg">
    <div class="font-bold  flex gap-2 text-[16px] py-3 px-4">
        <h1>OverView</h1>
        <h1 class="text-gray-500">Trips</h1>
        <h1 class="text-gray-500">Statistics</h1>
    </div>
    
  </div>
  <div class="w-[90%] h-fit pb-6 ml-[5%]  items-center justify-center  bg-slate-200 mt-6 rounded-lg">
    <div class="font-bold  flex flex-col gap-2 text-[16px] py-3 px-4">
        <div class="flex ">
          <Icon icon="material-symbols:wallet" class="text-3xl mr-2"/>
          <h1>Expenses</h1>
        </div>
        <div class="flex gap-6">
          <cards title="Total Expenses" Number="15" icon-name="material-symbols:wallet" />
          <cards title="Total Ammount" Number="15.30$" icon-name="material-symbols:wallet" />
        </div>
        <div class="flex ">
          <Icon icon="mdi:devices" class="text-3xl mr-2"/>
          <h1>Devices</h1>
        </div>
        <div class="flex gap-6">
          <cards title="Total Expenses" Number="15" icon-name="mdi:devices" />
          <cards title="Total Ammount" Number="15.30%" icon-name="mdi:devices" />
          <cards title="Total Expenses" Number="15" icon-name="mdi:devices" />
        </div>
        <div class="flex ">
          <Icon icon="icon-park-outline:every-user" class="text-3xl mr-2"/>
          <h1>Drivers</h1>
        </div>
        <div class="flex gap-6">
          <cards title="Total Drivers" Number="15" icon-name="icon-park-outline:every-user" />
          <cards title="Total Drivers" Number="15.30$" icon-name="icon-park-outline:every-user" />
          <cards title="Total Drivers" Number="15" icon-name="icon-park-outline:every-user" />
        </div>
        <div class="flex ">
          <Icon icon="icon-park-outline:every-user" class="text-3xl mr-2"/>
          <h1>Drivers</h1>
        </div>
        <div class="flex gap-6">
          <cards title="Total tyers" Number="15" icon-name="material-symbols-light:circle-outline" />
          <cards title="Total tyers" Number="15.30$" icon-name="material-symbols-light:circle-outline" />
          <cards title="Total tyers" Number="15" icon-name="material-symbols-light:circle-outline" />
        </div>
        <div class="flex ">
          <Icon icon="icon-park-outline:every-user" class="text-3xl mr-2"/>
          <h1>Docuoments
          </h1>
        </div>
        <div class="flex gap-6">
          <cards title="Total Docuoments" Number="15" icon-name="material-symbols:perm-media" />
          <cards title="Total Docuoments" Number="15.30$" icon-name="material-symbols:perm-media" />
          <cards title="Total Docuoments" Number="15" icon-name="material-symbols:perm-media" />
          
        </div>
    </div>

  </div>
</template>