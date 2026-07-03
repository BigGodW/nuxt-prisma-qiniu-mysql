<template>
    <div>
        <div class=" grid md:grid-cols-3 md:items-center">
            <div class=" md:col-span-2">
                <div class=" bg-amber-100 aspect-video flex flex-col justify-center">
                    <UCarousel v-slot="{ item }" loop arrows :autoplay="{ delay: 2000 }" wheel-gestures
                        :prev="{ variant: 'solid' }" :next="{ variant: 'solid' }" :items="items" :ui="{
                            item: 'basis-1/2 ps-0',
                            prev: 'sm:start-8',
                            next: 'sm:end-8',
                            container: 'ms-0'
                        }">
                        <img :src="item" class="h-full">
                    </UCarousel>
                </div>
            </div>
            <div class="flex flex-col self-start">
                <div class="m-2">
                    <UAlert title="网站通知！！" description="最新兰花信息同步上线中..." icon="svg-spinners:bars-scale-middle"
                        color="neutral" />
                </div>
                <div class=" flex-1 m-2">
                    <ClientIndexNewList></ClientIndexNewList>
                </div>
            </div>
        </div>
        <ClientIndexOrchids></ClientIndexOrchids>
    </div>
</template>
<script setup>
const items = [
    'http://localhost:3000/img/orchids/春兰.png',
    'http://localhost:3000/img/orchids/春剑.png',
    'http://localhost:3000/img/orchids/墨兰.png',
    'http://localhost:3000/img/orchids/莲瓣兰.png',
    'http://localhost:3000/img/orchids/蕙兰.png',
    'http://localhost:3000/img/orchids/寒兰.png'
]

</script>