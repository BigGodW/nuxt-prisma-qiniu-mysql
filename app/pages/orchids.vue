<template>
    <div>
        <h1>兰花数据库</h1>
        <div>
            <span>{{ cate }}-{{ type }}</span>
            <p>{{ getorchids }}</p>
        </div>
        <NuxtLink to="/orchids">
            <UButton>all</UButton>
        </NuxtLink>
        <NuxtLink v-for="i in 8" :to="`/orchids?cate=${i}&type=${type}`">
            <UButton>
                {{i}}
            </UButton>
        </NuxtLink>
        <br>
        <NuxtLink v-for="i in 8" :to="`/orchids?type=${i}&cate=${cate}`">
            <UButton>
                {{i}}
            </UButton>
        </NuxtLink>
    </div>
</template>
<script setup>
const route = useRoute();
const type = computed(()=>{
    return route.query.type? route.query.type : 'all'
})
const cate = computed(()=>{
    return route.query.cate? route.query.cate : 'all'
})
const getorchids = computed(()=>{
     if (!route.query.cate &&!route.query.type) {
        return '所有兰花';
    } else if (!route.query.type) {
        return '指定分类的兰花'
    } else if (!route.query.cate) {
        return  '指定类型的兰花'
    } else {
        return  '指定类型的指定分类';
    }
})

watch(
  () => route.fullPath,
  () => {
    
    console.log('重新获取兰花列表')
  }
);
</script>