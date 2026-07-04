<template>
    <div class="p-6">
        <div class="flex justify-between mb-4">
            <h2 class="text-xl font-semibold">轮播分组管理</h2>
            <el-button type="primary" @click="openAdd">新增分组</el-button>
        </div>
        <el-card shadow="hover">
            <el-table :data="tableData" v-loading="loading" border>
  <el-table-column label="排序" prop="sort" align="center" />
  <el-table-column label="分组名称" prop="name" align="center" />
  <el-table-column label="标识Key" prop="key" align="center" />
  <el-table-column label="状态" align="center">
    <template #default="scope">
      <el-tag :type="scope.row.enabled ? 'success' : 'danger'">
        {{ scope.row.enabled ? '启用' : '关闭' }}
      </el-tag>
    </template>
  </el-table-column>
  <!-- 加 ?. 防止 _count 不存在报错 -->
  <el-table-column label="图片数量" align="center">
    <template #default="scope">
      {{ scope.row._count?.items ?? 0 }}
    </template>
  </el-table-column>
  <el-table-column label="操作" align="center">
    <template #default="scope">
      <el-button size="small" @click="openEdit(scope.row)">编辑</el-button>
      <el-button size="small" type="primary" @click="goItem(scope.row)">管理图片</el-button>
      <el-button size="small" type="danger" @click="handleDel(scope.row)">删除</el-button>
    </template>
  </el-table-column>
</el-table>
        </el-card>

        <el-dialog v-model="dialogVisible" title="轮播分组" width="600">
            <el-form :model="form" label-width="100">
                <el-form-item label="分组名称" required>
                    <el-input v-model="form.name" placeholder="首页顶部轮播" />
                </el-form-item>
                <el-form-item label="唯一标识Key" required>
                    <el-input v-model="form.key" placeholder="home_top 英文下划线" />
                </el-form-item>
                <el-form-item label="排序">
                    <el-input v-model.number="form.sort" type="number" />
                </el-form-item>
                <el-form-item label="状态">
                    <el-switch v-model="form.enabled" active-text="启用" inactive-text="关闭" />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input v-model="form.description" type="textarea" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="submitLoading" @click="submit">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>
<script setup>
const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)
const submitLoading = ref(false)
const isEdit = ref(false)
const form = ref({
    id: null,
    name: '',
    key: '',
    sort: 0,
    enabled: true,
    description: ''
})
const loadData = async () => {
    loading.value = true
    const res = await $fetch('/api/carousel/group/list')
    tableData.value = res.data
    loading.value = false
}
const openAdd = () => {
    isEdit.value = false
    form.value = { id: null, name: '', key: '', sort: 0, enabled: true, description: '' }
    dialogVisible.value = true
}
const openEdit = (row) => {
    isEdit.value = true
    form.value = { ...row }
    dialogVisible.value = true
}
const goItem = (row) => {
    navigateTo(`/admin/carouselItem?groupId=${row.id}`)
}
const submit = async () => {
    if (!form.value.name || !form.value.key) return ElMessage.warning('名称、标识必填')
    submitLoading.value = true
    try {
        if (isEdit.value) {
            await $fetch('/api/carousel/group/update', { method: 'PUT', body: form.value })
        } else {
            await $fetch('/api/carousel/group/create', { method: 'POST', body: form.value })
        }
        dialogVisible.value = false
        loadData()
        ElMessage.success('保存成功')
    } catch (e) {
        ElMessage.error(e.data?.message || '操作失败')
    } finally {
        submitLoading.value = false
    }
}

const handleDel = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定删除轮播分组【${row.name}】？删除后该分组下所有轮播图片会一并清除，无法恢复！`,
      '危险删除提示',
      {
        type: 'warning',
        confirmButtonText: '确认删除',
        cancelButtonText: '取消'
      }
    )
    submitLoading.value = true
    await $fetch('/api/carousel/group/delete', {
      method: 'DELETE',
      body: { id: row.id }
    })
    ElMessage.success('分组及下属轮播图删除成功')
    loadData()
  } catch (err) {
    // 点击取消弹窗直接终止，不提示错误
    if (err === 'cancel' || err.message === 'cancel') return
    ElMessage.error(err.data?.message || '删除失败，请稍后重试')
  } finally {
    submitLoading.value = false
  }
}
onMounted(loadData)
</script>