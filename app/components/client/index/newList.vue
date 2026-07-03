<template>
    <div class="container mx-auto overflow-hidden ">
        <h1 class="text-xl font-bold mb-2 flex items-center ">
           <span class="">最新动态</span>
            <UIcon name="streamline-cyber-color:newspaper-2"></UIcon>
        
        </h1>
        <div v-if="newsList.length === 0" class="text-center text-gray-500">暂无新闻</div>
        <ul>
            <li v-for="news in newsList" :key="news.id" class="mb-1  border-gray-200  rounded">
                <NuxtLink class=" font-semibold">
                    <div class="flex justify-between items-center">
                        <div class=" flex-2 mr-1">
                            <h3> {{ news.title }}</h3>
                            <p class="text-gray-700 text-sm line-clamp-2">{{ news.summary }}</p>
                            <span class="text-gray-500 text-sm">发布日期: {{ news.publishedAt }}</span>
                        </div>
                        <div class="flex-1">
                            <img class=" aspect-video rounded-sm" :src="news.img" alt="">
                        </div>
                    </div>
                </NuxtLink>
            </li>
        </ul>
    </div>

</template>
<script setup>
const newsList = ref([
    {
        id: 1,
        title: '第一条新闻标题',
        summary: '这是第一条新闻的摘要这是第一条新闻的详细内容',
        content: '这是第一条新闻的详细内容这是第一条新闻的详细内容这是第一条新闻的详细内容',
        publishedAt: '2026 - 07 - 01',
        img: 'https://picsum.photos/640/640?random=1'
    },
    {
        id: 2,
        title: '第二条新闻',
        summary: '这是第二条新闻的摘要',
        content: '这是第二条新闻的详细内容',
        publishedAt: '2026 - 07 - 02',
        img: 'https://picsum.photos/640/640?random=1'
    },
    {
        id: 2,
        title: '第二条新闻',
        summary: '这是第二条新闻的摘要',
        content: '这是第二条新闻的详细内容',
        publishedAt: '2026 - 07 - 02',
        img: 'https://picsum.photos/640/640?random=1'
    },
    {
        id: 2,
        title: '第二条新闻',
        summary: '这是第二条新闻的摘要',
        content: '这是第二条新闻的详细内容',
        publishedAt: '2026 - 07 - 02',
        img: 'https://picsum.photos/640/640?random=1'
    }
]);


</script>