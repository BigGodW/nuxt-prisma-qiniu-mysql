<template>
  <div>
    <div>
      <NuxtLink to="/">首页</NuxtLink>
    </div>
    <p>{{ isShow }}</p>
    <span v-if="isShow">ssllalalfjaejfjjaj</span>
    <br>
    <UButton @click="isShow = !isShow">显示</UButton>
    <div>
      <div v-for="nav in navList" :key="nav.path">
        <NuxtLink :to="nav.path">{{ nav.name }}</NuxtLink>
      </div>
      
    </div>
  </div>
</template>
<script setup>
const isShow = ref(true)
const navList = [
  { name: '首页', path: '/' },
  { name: '兰花分类', path: '/admin/orchidcategory' },
  { name: '兰花类型', path: '/admin/orchidtype' },
  { name: '兰花', path: '/admin/orchid' },
  { name: '轮播分组', path: '/admin/carouselGroup' },
  { name: '轮播图片', path: '/admin/carouselItem' }
]
</script>