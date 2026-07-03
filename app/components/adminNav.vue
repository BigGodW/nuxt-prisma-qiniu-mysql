<template>
  <div>
    <div>
      <NuxtLink to="/">首页</NuxtLink>
    </div>
    <p>{{ isShow }}</p>
    <span v-if="isShow">ssllalalfjaejfjjaj</span>
    <br>
    <UButton @click="isShow = !isShow">an</UButton>
    <div>
      <div>
        <NuxtLink to="/admin/orchidcategory">兰花分类</NuxtLink>
      </div>
      <div>
        <NuxtLink to="/admin/orchidtype">兰花类型</NuxtLink>
      </div>
      <div>
        <NuxtLink to="/admin/orchid">兰花</NuxtLink>
      </div>
    </div>
  </div>
</template>
<script setup>
const isShow = ref(true)

</script>