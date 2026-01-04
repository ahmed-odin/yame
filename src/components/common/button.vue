<script setup>
const props= defineProps({
  label:{
    type:String,
    default:'Login'
  },
  width:{
    type:String,
    
  },
  height:{
    type:String,
  },
  borderRadius:{
    type:String,
    default:'20pxpx',
  },
})
</script>
<template>
  <button
  :style="{width: props.width, height: props.height, borderRadius: props.borderRadius}"
  class="bg-[#e8231c]    text-white " :label="label">
      {{label}}
  </button>
</template>