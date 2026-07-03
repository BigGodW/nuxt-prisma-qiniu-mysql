<template>
  <div class="flex flex-col h-screen">
    <div class="bg-accented flex-none flex justify-between items-center p-2">
      <h1>后台管理</h1>
      <div>
        <UColorModeButton />
      </div>
    </div>
    <div class="flex flex-1">
      <div class="">
        <AdminNav></AdminNav>
      </div>
      <div class=" bg-elevated flex-1 flex flex-col w-full">
        <div class="flex-1">
          <slot></slot>
        </div>
        <div class=" bg-accented flex-none">footer</div>
      </div>
    </div>
    
  </div>
</template>