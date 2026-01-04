<script setup>
   import { Icon } from '@iconify/vue';
const props= defineProps({ 
  placeholder:String,
  type:{
    type:String,
  },
  IconName:{
    type:String,
  },
  IconName2:{
    type:String,
  },
  bgColor:{
    type:String,
  },
  width:{
    type:String,
    default:'w-72',
  },
  height:{
    type:String,
    default:'h-8',
  }
},

)
</script>
<template>
  <div class="relative flex items-center">
    <Icon :icon="props.IconName" class="absolute ml-3 text-gray-500 text-xl"/>
    <Icon :icon="props.IconName2" class="absolute  right-3 text-gray-500 text-xl"/>
    <input
    :style="{width: props.width, height: props.height}"    
    :class="[ props.bgColor, ' text-[14px] border-none focus:ring-2 focus:ring-blue-500 font-sans py-4   px-10 rounded-lg ']"   :placeholder="placeholder" :type="type"  />
  </div>
</template>