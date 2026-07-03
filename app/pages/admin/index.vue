<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

</script>

<template>
  <div class="">
    <h1 class="text-2xl font-bold">Admin Dashboard</h1>
    <p>Welcome to the admin dashboard. Here you can manage your application settings and view analytics.</p>
    <div>
      <NuxtPage>
        <slot></slot>
      </NuxtPage>
    </div>
  </div>
</template>
