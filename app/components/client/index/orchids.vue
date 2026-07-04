<template>
    <div>
        <div>
            <USeparator>
                <h1 class=" text-2xl m-2 py-2 md:py-12">兰花分类</h1>
            </USeparator>
            <UMarquee pause-on-hover>
                <NuxtLink :to="'/orchids?cate=' + `${category.id}`" class="flex m-2"
                    v-for="category in orchidCategories.data">
                    <div class="flex flex-col items-center ">
                        <div class="w-24">
                            <img :src="`${useRuntimeConfig().public.qiniuDomain}${category.img}`"
                                class=" rounded-full w-24 h-24" alt="">
                        </div>
                        <p class="text-center">{{ category.name }}</p>
                        <div class="w-32 h-32 md:w-48  text-sm md:text-lg">
                            <p class="text-center">{{ category.description }}</p>
                        </div>
                    </div>
                </NuxtLink>
            </UMarquee>
        </div>
        <div>
            <USeparator>
                <h1 class=" text-2xl m-2 py-2 md:py-12">兰花类型</h1>
            </USeparator>
            <UMarquee reverse pause-on-hover>
                <NuxtLink :to="'/orchids?type=' + `${orchidType.id}`" class="flex m-2"
                    v-for="orchidType in orchidTypes.data">
                    <div class="flex flex-col items-center ">
                        <div class="w-24">
                            <img :src="`${useRuntimeConfig().public.qiniuDomain}${orchidType.img}`"
                                class=" rounded-full w-24 h-24" alt="">
                        </div>
                        <p class="text-center">{{ orchidType.title }}</p>
                        <div class="w-32 h-48 text-sm md:text-lg">
                            <p>{{ orchidType.description }}</p>
                        </div>
                    </div>
                </NuxtLink>
            </UMarquee>
        </div>
    </div>
</template>
<script setup>

const { data: orchidCategories } = await useFetch('/api/orchid/category/list')
const { data: orchidTypes } = await useFetch('/api/orchid/type/list')
</script>