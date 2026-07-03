<template>
  <div>
    <div>
      <NuxtLink to="/">首页</NuxtLink>
    </div>
    <p>{{ isShow }}</p>
    <span v-if="isShow">ssllalalfjaejfjjaj</span>
    <br>
    <UButton @click="isShow = !isShow">an</UButton>
  </div>
</template>
<script setup>
const isShow = ref(true)

</script>