<template>
    <div class="p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold">兰花管理</h2>
        <el-button type="primary" @click="openAddDialog">新增兰花</el-button>
      </div>
  
      <el-card shadow="hover" class="mb-4">
        <el-row :gutter="20">
          <el-col span="6">
            <el-input v-model="search.keyword" placeholder="搜索品名/编号" clearable />
          </el-col>
          <el-col span="6">
            <el-select v-model="search.categoryId" placeholder="全部分类" clearable style="width:100%">
              <el-option v-for="c in categoryList" :key="c.id" :label="c.name" :value="c.id" />
            </el-select>
          </el-col>
          <el-col span="4">
            <el-button type="primary" @click="loadTableData">查询</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-col>
        </el-row>
      </el-card>
  
      <el-card shadow="hover">
        <el-table :data="tableData" v-loading="tableLoading" border style="width:100%">
          <el-table-column label="编号" prop="code" align="center" />
          <el-table-column label="品名" prop="name" align="center" />
          <el-table-column label="所属分类" prop="category.name" align="center" />
          <el-table-column label="瓣型" align="center">
            <template #default="scope">
              <el-tag v-for="t in scope.row.types" :key="t.id" size="small" class="mr-1">{{ t.name }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="售价" prop="price" align="center" />
          <el-table-column label="库存" prop="stock" align="center" />
          <el-table-column label="封面" align="center" width="80">
            <template #default="scope">
              <el-image
                v-if="scope.row.imageKeys?.length"
                :src="getImgUrl(scope.row.imageKeys[0])"
                style="width:50px;height:50px"
                fit="cover"
                :preview-src-list="scope.row.imageKeys.map(k => getImgUrl(k))"
              />
              <span v-else class="text-gray-400 text-xs">无图</span>
            </template>
          </el-table-column>
          <el-table-column label="产地" prop="origin" align="center" />
          <el-table-column label="操作" align="center" width="180">
            <template #default="scope">
              <el-button size="small" @click="openDetail(scope.row)">详情</el-button>
              <el-button size="small" @click="openEditDialog(scope.row)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
  
        <div class="flex justify-end mt-4">
          <el-pagination
            v-model:current-page="pageNum"
            v-model:page-size="pageSize"
            :total="totalCount"
            @current-change="loadTableData"
            layout="total, sizes, prev, pager, next, jumper"
          />
        </div>
      </el-card>
  
      <!-- 新增/编辑弹窗 -->
      <el-dialog v-model="dialogVisible" title="兰花信息" width="720px" @open="loadSelectOption">
        <el-form :model="form" label-width="80px">
          <el-row :gutter="16">
            <el-col span="12">
              <el-form-item label="品名" required>
                <el-input v-model="form.name" placeholder="如：宋梅" />
              </el-form-item>
            </el-col>
            <el-col span="12">
              <el-form-item label="编号">
                <el-input v-model="form.code" placeholder="唯一编号" />
              </el-form-item>
            </el-col>
          </el-row>
  
          <el-row :gutter="16">
            <el-col span="12">
              <el-form-item label="兰花分类" required>
                <el-select v-model="form.categoryId" placeholder="选择分类" style="width: 210px" :loading="optionLoading" >
                  <el-option v-for="c in categoryList" :key="c.id" :label="c.name" :value="c.id" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col span="12">
              <el-form-item label="瓣型" required>
                <el-select v-model="form.typeIds" multiple placeholder="多选瓣型" style="width:180px" :loading="optionLoading">
                  <el-option v-for="t in typeList" :key="t.id" :label="t.name" :value="t.id" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
  
          <el-row :gutter="16">
            <el-col span="12">
              <el-form-item label="售价">
                <el-input v-model.number="form.price" type="number" placeholder="数字" />
              </el-form-item>
            </el-col>
            <el-col span="12">
              <el-form-item label="库存">
                <el-input v-model.number="form.stock" type="number" placeholder="库存数量" />
              </el-form-item>
            </el-col>
          </el-row>
  
          <el-form-item label="产地">
            <el-input v-model="form.origin" placeholder="产地信息" />
          </el-form-item>
  
          <el-form-item label="详情介绍">
            <el-input v-model="form.description" type="textarea" rows="3" placeholder="兰花介绍" />
          </el-form-item>
  
          <el-form-item label="多图上传">
            <el-upload
              action=""
              list-type="picture-card"
              :file-list="imgFileList"
              :http-request="customUpload"
              :on-remove="handleRemoveImg"
            >
              <template #default>
                <el-icon><Plus /></el-icon>
              </template>
            </el-upload>
          </el-form-item>
        </el-form>
  
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" :loading="submitLoading" @click="submitForm">保存</el-button>
          </span>
        </template>
      </el-dialog>
  
      <!-- 详情弹窗 -->
      <el-dialog v-model="detailVisible" title="兰花详情" width="700px">
        <el-descriptions :data="detailInfo" border column="2" />
        <div class="mt-4">
          <div>
            {{ detailInfo }}
          </div>
          <h4 class="mb-2">图片展示</h4>
          <div class="flex gap-2 flex-wrap">
            <el-image
              v-for="key in detailInfo.imageKeys"
              :key="key"
              :src="getImgUrl(key)"
              style="width:100px;height:100px"
              fit="cover"
              :preview-src-list="detailInfo.imageKeys.map(k => getImgUrl(k))"
            />
          </div>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { Plus } from '@element-plus/icons-vue'
  const { upload } = useUploadQiniu()
  // 读取runtimeConfig CDN域名
  const config = useRuntimeConfig()
  const QINIU_DOMAIN = config.public.qiniuDomain
  
  // 拼接图片地址
  const getImgUrl = (key) => {
    if (!key || !QINIU_DOMAIN) return ''
    const domain = QINIU_DOMAIN.endsWith('/') ? QINIU_DOMAIN : `${QINIU_DOMAIN}/`
    return `${domain}${key}`
  }
  
  // 分页
  const pageNum = ref(1)
  const pageSize = ref(10)
  const totalCount = ref(0)
  const tableData = ref([])
  const tableLoading = ref(false)
  
  // 搜索条件
  const search = ref({
    keyword: '',
    categoryId: null
  })
  
  // 弹窗控制
  const dialogVisible = ref(false)
  const detailVisible = ref(false)
  const isEdit = ref(false)
  const submitLoading = ref(false)
  const optionLoading = ref(false)
  
  // 下拉选项
  const categoryList = ref([])
  const typeList = ref([])
  
  // 表单数据
  const form = ref({
    id: null,
    name: '',
    code: '',
    categoryId: null,
    typeIds: [],
    price: 0,
    stock: 0,
    origin: '',
    description: '',
    imageKeys: []
  })
  const imgFileList = ref([])
  const detailInfo = ref({})
  
  // 加载兰花列表
  const loadTableData = async () => {
    tableLoading.value = true
    try {
      const res = await $fetch('/api/orchid/list', {
        query: {
          page: pageNum.value,
          pageSize: pageSize.value,
          keyword: search.value.keyword,
          categoryId: search.value.categoryId
        }
      })
      tableData.value = res.data
      totalCount.value = res.total
    } catch (err) {
      ElMessage.error('列表加载失败')
    } finally {
      tableLoading.value = false
    }
  }
  
  // 加载分类、瓣型下拉
  const loadSelectOption = async () => {
    optionLoading.value = true
    try {
      const [catRes, typeRes] = await Promise.all([
        $fetch('/api/orchid/category/list'),
        $fetch('/api/orchid/type/list')
      ])
      categoryList.value = catRes.data
      typeList.value = typeRes.data
    } catch (err) {
      ElMessage.error('下拉数据加载失败')
    } finally {
      optionLoading.value = false
    }
  }
  
  // 重置搜索
  const resetSearch = () => {
    search.value = { keyword: '', categoryId: null }
    pageNum.value = 1
    loadTableData()
  }
  
  // 打开新增
  const openAddDialog = () => {
    isEdit.value = false
    form.value = {
      id: null,
      name: '',
      code: '',
      categoryId: null,
      typeIds: [],
      price: 0,
      stock: 0,
      origin: '',
      description: '',
      imageKeys: []
    }
    imgFileList.value = []
    dialogVisible.value = true
  }
  
  // 打开编辑
  const openEditDialog = (row) => {
    isEdit.value = true
    form.value = {
      ...row,
      categoryId: row.category.id,
      typeIds: row.types.map(t => t.id),
      imageKeys: [...row.imageKeys]
    }
    imgFileList.value = row.imageKeys.map(key => ({ url: getImgUrl(key), key }))
    dialogVisible.value = true
  }
  
  // 打开详情弹窗
  const openDetail = async (row) => {
    const res = await $fetch(`/api/orchid/detail?id=${row.id}`)
    detailInfo.value = {
      品名: res.data.name,
      编号: res.data.code || '无',
      分类: res.data.category.name,
      瓣型: res.data.types.map(t => t.name).join('、'),
      售价: res.data.price,
      库存: res.data.stock,
      产地: res.data.origin || '无',
      介绍: res.data.description || '无',
      imageKeys: res.data.imageKeys
    }
    detailVisible.value = true
  }
  
  // 自定义上传多图
  const customUpload = async (opt) => {
    const { file, onSuccess, onError } = opt
    try {
      const res = await upload(file, '/orchid/main')
      form.value.imageKeys.push(res.key)
      imgFileList.value.push({ url: getImgUrl(res.key), key: res.key })
      onSuccess()
      ElMessage.success('图片上传成功')
    } catch (err) {
      onError()
      ElMessage.error(err.message)
    }
  }
  
  // 删除已上传图片
  const handleRemoveImg = (file) => {
    const idx = form.value.imageKeys.findIndex(k => k === file.key)
    if (idx > -1) form.value.imageKeys.splice(idx, 1)
  }
  
  // 提交保存
  const submitForm = async () => {
    if (!form.value.name) return ElMessage.warning('请填写品名')
    if (!form.value.categoryId) return ElMessage.warning('请选择分类')
    if (!form.value.typeIds.length) return ElMessage.warning('至少选择一个瓣型')
  
    submitLoading.value = true
    try {
      if (isEdit.value) {
        await $fetch('/api/orchid/update', {
          method: 'PUT',
          body: form.value
        })
        ElMessage.success('修改成功')
      } else {
        await $fetch('/api/orchid/create', {
          method: 'POST',
          body: form.value
        })
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
      loadTableData()
    } catch (err) {
      ElMessage.error(err.data?.message || '操作失败')
    } finally {
      submitLoading.value = false
    }
  }
  
  // 删除兰花
  const handleDelete = async (row) => {
    await ElMessageBox.confirm(`确定删除【${row.name}】`, '删除提示', { type: 'warning' })
    try {
      await $fetch('/api/orchid/delete', {
        method: 'DELETE',
        body: { id: row.id }
      })
      ElMessage.success('删除成功')
      loadTableData()
    } catch (err) {
      ElMessage.error(err.data?.message || '删除失败')
    }
  }
  
  onMounted(() => {
    loadTableData()
  })
  </script>
  
  <style scoped>
  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
  .el-upload-list__item {
    width: 100px;
    height: 100px;
  }
  </style>