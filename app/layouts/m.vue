<template>
    <div>
            <div>
                <div class=" grid md:grid-cols-3">
                    <div class="bg-red-100  md:col-span-2">
                        <div class=" aspect-video"></div>
                    </div>
                    <div class="flex flex-col">
                        <div class=" bg-blue-100">网站公告</div>
                        <div class=" bg-gray-200 flex-1">网站新闻</div>
                    </div>
                </div>
            </div>
        <div>
            <slot></slot>
        </div>
        <div class="w-full h-32 bg-amber-100">
            <h1>底部导航菜d单</h1>
        </div>
    </div>
</template>