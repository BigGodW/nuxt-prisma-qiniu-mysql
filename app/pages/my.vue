<template>
  <div class="p-6 max-w-2xl mx-auto">
    <input ref="fileInput" type="file" hidden @change="handleUpload" />
    <button @click="$refs.fileInput.click()" :disabled="uploading">
      {{ uploading ? '上传中...' : '选择文件上传' }}
    </button>
    <p v-if="errorMsg" class="text-red-500 mt-2">{{ errorMsg }}</p>

    <div class="mt-6">
      <h3 class="text-lg font-medium mb-2">文件列表</h3>
      <div v-for="item in fileList" :key="item.id" class="flex justify-between border p-3 mb-2">
        <div>
          <p>{{ item.filename }}</p>
          <a :href="item.url" target="_blank" class="text-blue-500 text-sm">预览</a>
        </div>
        <button
          @click="handleDel(item.id)"
          class="text-red-500"
          :disabled="deleting"
        >
          {{ deleting ? '删除中' : '删除' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const fileInput = ref(null)
const fileList = ref([])
// 同时拿到上传、删除方法
const { upload, removeFile, uploading, deleting, errorMsg } = useUploadQiniu()

// 刷新列表
const getList = async () => {
  const res = await $fetch('/api/file/list')
  fileList.value = res.data
}

onMounted(() => getList())

// 上传
const handleUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  try {
    await upload(file, '/upload/image',{fileType:'auto'})
    await getList()
  } catch (err) {
    alert(err.message)
  } finally {
    fileInput.value.value = ''
  }
}

// 删除
const handleDel = async (id) => {
  if (!confirm('确定删除该文件？云端文件将同步清除！')) return
  try {
    await removeFile(id)
    await getList()
  } catch (err) {
    alert(err.message)
  }
}
</script>