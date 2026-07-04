<template>
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold">兰花分类管理</h2>
        <el-button type="primary" @click="openAddDialog">新增分类</el-button>
      </div>
  
      <el-card shadow="hover">
        <el-table :data="tableData" v-loading="loading" border style="">
          <el-table-column label="排序" prop="sort" :width="80" align="center" />
          <el-table-column label="分类名称" prop="name"  align="center" />
          <el-table-column label="封面图" align="center" >
            <template #default="scope">
              <el-image
                v-if="scope.row.img"
                :src="getImg(scope.row.img)"
                style="width:50px;height:50px"
                fit="cover"
                :preview-src-list="[getImg(scope.row.img)]"
              />
              <span v-else class="text-gray-400">无图</span>
            </template>
          </el-table-column>
          <el-table-column label="备注" prop="description" 
          class=" line-clamp-2"
          align="center" >
          <template #default="scope">
            <p class="line-clamp-2"> {{ scope.row.description }} </p>
          </template>
        </el-table-column>  
          <el-table-column label="关联兰花" align="center" >
            <template #default="scope">{{ scope.row._count.orchids }} 株</template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="160">
            <template #default="scope">
              <el-button size="small" @click="openEditDialog(scope.row)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
  
      <!-- 弹窗 -->
      <el-dialog v-model="dialogVisible" title="分类信息" width="600px">
        <el-form :model="form" label-width="100px">
          <el-form-item label="分类名称" required>
            <el-input v-model="form.name" placeholder="请输入分类名称" />
          </el-form-item>
          <el-form-item label="排序">
            <el-input v-model.number="form.sort" type="number" placeholder="数字越小越靠前" />
          </el-form-item>
          <el-form-item label="封面图片">
            <el-upload
              action=""
              list-type="picture-card"
              :limit="1"
              :file-list="fileList"
              :http-request="uploadImg"
              :on-remove="removeImg"
            >
              <template #default>
                <el-icon><Plus /></el-icon>
              </template>
            </el-upload>
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="form.description" type="textarea" rows="3" />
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
  import { Plus } from '@element-plus/icons-vue'
  const { upload } = useUploadQiniu()
  const config = useRuntimeConfig()
  const QINIU_DOMAIN = config.public.qiniuDomain
  
  const loading = ref(false)
  const tableData = ref([])
  const dialogVisible = ref(false)
  const submitLoading = ref(false)
  const fileList = ref([])
  const isEdit = ref(false)
  const form = ref({
    id: null,
    name: '',
    sort: 0,
    img: '',
    description: ''
  })
  
  const getImg = (key) => key ? `${QINIU_DOMAIN}${key}` : ''
  
  // 加载列表
  const loadData = async () => {
    loading.value = true
    try {
      const res = await $fetch('/api/orchid/category/list')
      tableData.value = res.data
    } catch (err) {
      ElMessage.error('加载失败')
    } finally {
      loading.value = false
    }
  }
  
  // 新增弹窗
  const openAddDialog = () => {
    isEdit.value = false
    form.value = { id: null, name: '', sort: 0, img: '', description: '' }
    fileList.value = []
    dialogVisible.value = true
  }
  
  // 编辑弹窗
  const openEditDialog = (row) => {
    isEdit.value = true
    form.value = { ...row }
    fileList.value = []
    if (row.img) {
      fileList.value = [{ url: getImg(row.img), key: row.img }]
    }
    dialogVisible.value = true
  }
  
  // 自定义上传
  const uploadImg = async (opt) => {
    const { file, onSuccess, onError } = opt
    try {
      const res = await upload(file, '/orchid/category')
      form.value.img = res.key
      onSuccess()
      ElMessage.success('上传成功')
    } catch (err){}
      onError()
      ElMessage.error(err.message)
    }
  
  
  // 删除图片
  const removeImg = () => {
    form.value.img = ''
    fileList.value = []
  }
  
  // 提交
  const submit = async () => {
    if (!form.value.name) return ElMessage.warning('请填写分类名称')
    submitLoading.value = true
    try {
      if (isEdit.value) {
        await $fetch('/api/orchid/category/update', { method: 'PUT', body: form.value })
        ElMessage.success('修改成功')
      } else {
        await $fetch('/api/orchid/category/create', { method: 'POST', body: form.value })
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
      loadData()
    } catch (err) {
      ElMessage.error(err.data?.message || '操作失败')
    } finally {
      submitLoading.value = false
    }
  }
  
  // 删除
  const handleDelete = async (row) => {
    await ElMessageBox.confirm(`确定删除【${row.name}】？有兰花绑定则无法删除`, '提示', { type: 'warning' })
    try {
      await $fetch('/api/orchid/category/delete', { method: 'DELETE', body: { id: row.id } })
      ElMessage.success('删除成功')
      loadData()
    } catch (err) {
      ElMessage.error(err.data?.message || '删除失败')
    }
  }
  
  onMounted(() => loadData())
  </script>
  
  <style scoped>
  .el-upload-list__item {
    width: 80px;
    height: 80px;
  }
  </style>