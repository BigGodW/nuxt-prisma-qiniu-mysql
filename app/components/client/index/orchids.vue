<template>
    <div>

    
    <div>
        <USeparator  >
            <h1 class=" text-2xl m-2">兰花分类</h1>
        </USeparator>
        <UMarquee pause-on-hover>
            <NuxtLink :to="'/orchids?cate='+`${orchid.id}`" class="flex m-2" v-for="orchid in orchids">
                <div class="flex flex-col items-center ">
                    <div class="w-24">
                        <img :src="orchid.img" class="" alt="">
                    </div>
                    <p class="text-center">{{ orchid.title }}</p>
                    <div class="w-32 h-48 text-sm md:text-lg">
                        <p >{{ orchid.desc }}</p>
                    </div>
                </div>
            </NuxtLink>
        </UMarquee>
    </div>
    <div>
        <USeparator  >
            <h1 class=" text-2xl m-2">兰花类型</h1>
        </USeparator>
        <UMarquee reverse pause-on-hover>
            <NuxtLink :to="'/orchids?type='+`${orchid.id}`" class="flex m-2" v-for="orchid in orchids">
                <div class="flex flex-col items-center ">
                    <div class="w-24">
                        <img :src="orchid.img" class="" alt="">
                    </div>
                    <p class="text-center">{{ orchid.title }}</p>
                    <div class="w-32 h-48 text-sm md:text-lg">
                        <p >{{ orchid.desc }}</p>
                    </div>
                </div>
            </NuxtLink>
        </UMarquee>
    </div>
    </div>
</template>
<script setup>
const orchids = ref([
    {
        id: '1',
        title: '春剑',
        desc: '春剑是春兰的一个变种，通常花茎直立，着花2 - 5朵，花色丰富，有黄绿、紫红等。',
        img: '/img/orchids/春剑.png'
    },
    {
        id: '2',
        title: '春兰',
        desc: '春兰植株矮小，花多单生，花香清幽，是中国兰花中栽培历史最为悠久的种类之一。',
        img: '/img/orchids/春兰.png'
    },
    {
        id: '3',
        title: '蕙兰',
        desc: '蕙兰花茎粗壮，着花5 - 11朵，花型较大，香气浓郁，常见花色有黄绿、绿等。',
        img: '/img/orchids/蕙兰.png'
    },
    {
        id: '4',
        title: '夏兰',
        desc: '夏兰即蕙兰的别称，花期通常在夏季，花朵繁茂，观赏价值高。',
        img: '/img/orchids/夏兰.png'
    },
    {
        id: '5',
        title: '莲瓣兰',
        desc: '莲瓣兰花瓣呈椭条形，酷似盛开的莲藕花瓣，花姿优雅，花色丰富。',
        img: '/img/orchids/莲瓣兰.png'
    },
    {
        id: '6',
        title: '墨兰',
        desc: '墨兰又称报岁兰，叶片宽厚，花色多为紫褐色，花朵较大且有光泽。',
        img: '/img/orchids/墨兰.png'
    },
    {
        id: '7',
        title: '送春',
        desc: '送春叶片较多，常呈丛生状，花茎稍弯曲，着花3 - 9朵，花香淡雅。',
        img: '/img/orchids/春兰.png'
    }
])

</script>