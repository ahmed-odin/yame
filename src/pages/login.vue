<script setup>
import Input from '../components/common/input.vue'
import Button from '../components/common/button.vue';
</script>
<template>
 <div class="body flex justify-center items-center h-screen ">
  <div class="flex gap-11 w-[700px] h-fit pb-10 font-sans bg-[#fdf9fa] rounded-3xl ">
    <div class="flex flex-col gap-3 ml-10  items-center  text-black ">
      <img src="../assets/images/Avatar.png" class="w-24 mt-4" alt="">
      <p class="font-[12px] ">Welcome Back!</p>
      <Input width="275px" height="25px" bgColor="bg-slate-200" IconName="mdi:user" placeholder="Username" />
      <Input bgColor="bg-slate-200" width="275px" height="25px" IconName="material-symbols:password" placeholder="PassWord" type="password" />
      <p class="font-[8px] cursor-pointer  mt-1 text-blue-400">
        Forget Password?
      </p>
      <router-link  to="/dashboard">
        <Button width="275px" border-radius="20px" height="30px" label="Login"/>
      </router-link>
      
      
    </div>
    <div class="flex gap-3 flex-col items-center ml-16 mt-6  ">
      <img src="../assets/images/logo.png" alt="" class="w-40">
      <div class="flex  ">
          <p class="flex "><div class="bg-red-700 mt-2  w-2 h-2 rounded-full"></div>..Lorem ipsum dolor sit </p>
      </div>
       <div class="flex  ">
          <p class="flex "><div class="bg-red-700 mt-2  w-2 h-2 rounded-full"></div>..Lorem ipsum dolor sit </p>
      </div>
       <div class="flex  ">
          <p class="flex "><div class="bg-red-700 mt-2  w-2 h-2 rounded-full"></div>..Lorem ipsum dolor sit </p>
      </div>
    </div>
  </div>
 </div>
</template>
<style scoped>
.body{
  background-color: violet ;
}
</style>