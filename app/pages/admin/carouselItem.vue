<template>
  <div class="p-6">
    <div class="flex justify-between mb-4 items-center">
      <h2 class="text-xl font-semibold">轮播图片管理</h2>
      <div class="flex items-center gap-3">
        <el-select v-model="query.groupId" placeholder="选择分组" @change="loadData" style="width:120px">
          <el-option v-for="g in groupList" :key="g.id" :label="g.name" :value="g.id" />
        </el-select>
        <el-button type="primary" @click="openAdd">新增轮播图</el-button>
      </div>
    </div>

    <el-card shadow="hover">
      <el-table :data="tableData" v-loading="loading" border style="width:100%">
        <el-table-column label="排序" prop="sort" align="center" width="80" />
        <el-table-column label="图片" align="center" width="140">
          <template #default="scope">
            <el-image
              v-if="scope.row.imgKey"
              :src="getImg(scope.row.imgKey)"
              style="width:120px;height:50px"
              fit="cover"
              :preview-src-list="[getImg(scope.row.imgKey)]"
            />
            <span v-else class="text-gray-400">无图</span>
          </template>
        </el-table-column>
        <el-table-column label="标题" prop="title" align="center" />
        <el-table-column label="跳转链接" prop="link" align="center" />
        <el-table-column label="所属分组" align="center">
          <template #default="scope">
            {{ scope.row.group?.name || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="状态" align="center" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.enabled ? 'success' : 'danger'" size="small">
              {{ scope.row.enabled ? '启用' : '关闭' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" width="160">
          <template #default="scope">
            <el-button size="small" @click="openEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDel(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="轮播图片" width="650">
      <el-form :model="form" label-width="100px">
        <el-form-item label="所属分组" required>
          <el-select v-model="form.groupId" style="width:100%">
            <el-option v-for="g in groupList" :key="g.id" :label="g.name" :value="g.id" />
          </el-select>
        </el-form-item>

        <el-form-item label="上传图片" required>
          <el-upload
            action=""
            list-type="picture-card"
            :limit="1"
            :http-request="uploadImg"
            :file-list="fileList"
            @remove="removeImg"
          >
            <template #default>
              <el-icon><Plus /></el-icon>
            </template>
          </el-upload>
        </el-form-item>

        <el-form-item label="标题">
          <el-input v-model="form.title" placeholder="轮播标题（选填）" />
        </el-form-item>

        <el-form-item label="跳转链接">
          <el-input v-model="form.link" placeholder="商品ID / 完整外链" />
        </el-form-item>

        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="排序">
              <el-input v-model.number="form.sort" type="number" placeholder="数字越小越靠前" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="启用状态">
              <el-switch v-model="form.enabled" active-text="启用" inactive-text="关闭" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <span class="dialog-footer flex justify-end gap-3">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="submit">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { Plus } from '@element-plus/icons-vue'
const config = useRuntimeConfig()
const QINIU_DOMAIN = config.public.qiniuDomain
const { upload } = useUploadQiniu()
const route = useRoute()

// 查询参数
const query = ref({
  groupId: route.query.groupId ? Number(route.query.groupId) : null
})

const loading = ref(false)
const tableData = ref([])
const groupList = ref([])

const dialogVisible = ref(false)
const submitLoading = ref(false)
const isEdit = ref(false)
const fileList = ref([])

// 表单
const form = ref({
  id: null,
  groupId: null,
  title: '',
  link: '',
  imgKey: '',
  sort: 0,
  enabled: true
})

// 安全拼接图片地址
const getImg = (key) => {
  if (!key || !QINIU_DOMAIN) return ''
  const domain = QINIU_DOMAIN.endsWith('/') ? QINIU_DOMAIN : `${QINIU_DOMAIN}/`
  return `${domain}${key}`
}

// 加载分组下拉
const loadGroup = async () => {
  try {
    const res = await $fetch('/api/carousel/group/list')
    groupList.value = res.data || []
  } catch (err) {
    ElMessage.error('分组数据加载失败')
  }
}

// 加载轮播图列表
const loadData = async () => {
  loading.value = true
  try {
    const res = await $fetch('/api/carousel/item/list', {
      query: { groupId: query.value.groupId }
    })
    tableData.value = res.data || []
  } catch (err) {
    ElMessage.error('列表加载失败')
  } finally {
    loading.value = false
  }
}

// 打开新增
const openAdd = () => {
  isEdit.value = false
  form.value = {
    id: null,
    groupId: query.value.groupId,
    title: '',
    link: '',
    imgKey: '',
    sort: 0,
    enabled: true
  }
  fileList.value = []
  dialogVisible.value = true
}

// 打开编辑
const openEdit = (row) => {
  isEdit.value = true
  form.value = { ...row }
  fileList.value = []
  if (row.imgKey) {
    fileList.value = [{ url: getImg(row.imgKey), key: row.imgKey }]
  }
  dialogVisible.value = true
}

// 自定义上传
const uploadImg = async (opt) => {
  const { file, onSuccess, onError } = opt
  try {
    const res = await upload(file, '/carousel')
    form.value.imgKey = res.key
    fileList.value = [{ url: getImg(res.key), key: res.key }]
    onSuccess()
    ElMessage.success('图片上传成功')
  } catch (err) {
    onError()
    ElMessage.error(err.message || '上传失败')
  }
}

// 删除图片
const removeImg = () => {
  form.value.imgKey = ''
  fileList.value = []
}

// 提交保存
const submit = async () => {
  if (!form.value.groupId) return ElMessage.warning('请选择所属分组')
  if (!form.value.imgKey) return ElMessage.warning('请上传轮播图片')

  submitLoading.value = true
  try {
    if (isEdit.value) {
      await $fetch('/api/carousel/item/update', {
        method: 'PUT',
        body: form.value
      })
      ElMessage.success('修改成功')
    } else {
      await $fetch('/api/carousel/item/create', {
        method: 'POST',
        body: form.value
      })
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

// 删除单张轮播图
const handleDel = async (row) => {
  await ElMessageBox.confirm(`确定删除【${row.title || '轮播图'}】`, '删除提示', { type: 'warning' })
  try {
    await $fetch('/api/carousel/item/delete', {
      method: 'DELETE',
      body: { id: row.id }
    })
    ElMessage.success('删除成功')
    loadData()
  } catch (err) {
    ElMessage.error(err.data?.message || '删除失败')
  }
}

// 页面初始化
onMounted(async () => {
  await loadGroup()
  loadData()
})
</script>

<style scoped>
.el-upload-list__item {
  width: 120px;
  height: 60px;
}
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>