<template>
  <div>
    <UApp class="scrollbar-none overflow-auto">
      <UHeader title="wubug" :toggle="false">
        <template #title>
          <h1>wubug</h1>
        </template>
        <UNavigationMenu :items="items" />
        <template #body>
          <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
        </template>
        <template #right>
      <UColorModeButton />
    </template>
      </UHeader>

      <UMain class=" overflow-auto">
        <slot />
      </UMain>
      <UFooter>
        <h1>底部导航</h1>
      </UFooter>
      <div class="footer lg:invisible">
        <div class="w-full  h-16"></div>
        <div class="w-full bg-default h-16 fixed bottom-0">
          <div class="flex justify-around h-full">
            <NuxtLink :to="item.to" v-for="item in items" class=" flex flex-col items-center  justify-center"
              active-class="text-blue-300">
              <UIcon :name="item.icon" class="size-8"></UIcon>
              <span>{{ item.label }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>

    </UApp>
  </div>
</template>
<script setup>

const items = computed(() => [
  {
    label: '首页',
    to: '/',
    icon: "svg-spinners:blocks-scale"
  },
  {
    label: '兰花',
    to: '/orchids',
    icon: 'svg-spinners:gooey-balls-1'
  },
  {
    label: '后台',
    to: '/admin',
    icon: "svg-spinners:blocks-wave"
  },
  {
    label: '我的',
    to: '/my',
    target: '_blank',
    icon: "line-md:account"
  }
])

</script>
