import imageCompression from 'browser-image-compression'

export const useUploadQiniu = () => {
  const uploading = ref(false)
  const deleting = ref(false)
  const errorMsg = ref('')

  /**
   * @param {File} file 原始文件
   * @param {string} path 七牛存储目录
   * @param {Object} compressConfig 压缩自定义配置
   * @returns 数据库文件记录
   */
  const upload = async (
    file,
    path = '/file',
    compressConfig = {}
  ) => {
    if (!file) {
      errorMsg.value = '请选择文件'
      throw new Error(errorMsg.value)
    }
    uploading.value = true
    errorMsg.value = ''
    let targetFile = file
    let storeExt = ''

    try {
      const isImage = file.type.startsWith('image/')
      const isGif = file.type === 'image/gif'

      // GIF动图：不压缩、不转webp，直接原图上传，保留动画
      if (isImage && !isGif) {
        // 默认配置：强制webp压缩
        const baseOpt = {
          maxSizeMB: 2,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
          fileType: 'image/webp',
          initialQuality: 0.75,
          alwaysKeepResolution: true
        }
        const opt = { ...baseOpt, ...compressConfig }
        targetFile = await imageCompression(file, opt)

        // 判断后缀
        if (opt.fileType === 'auto') {
          storeExt = file.name.split('.').pop()
        } else {
          storeExt = 'webp'
        }
      } else {
        // GIF / 非图片：使用原文件、原后缀
        storeExt = file.name.split('.').pop()
      }

      // 获取七牛上传凭证
      const { token } = await $fetch('/api/qiniu/token')

      // 生成唯一存储key
      const randomName = `${Date.now()}-${Math.random().toString(36).slice(2)}`
      const key = `${path.replace(/^\//, '')}/${randomName}.${storeExt}`

      // 直传华南z0 up-z0.qiniup.com
      const formData = new FormData()
      formData.append('token', token)
      formData.append('key', key)
      formData.append('file', targetFile)

      const uploadRes = await fetch('https://up-z0.qiniup.com', {
        method: 'POST',
        body: formData
      })
      const uploadData = await uploadRes.json()

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || '七牛云上传失败')
      }

      // 入库
      const dbRes = await $fetch('/api/file/save', {
        method: 'POST',
        body: {
          key: uploadData.key,
          filename: file.name,
          size: targetFile.size,
          mimeType: targetFile.type
        }
      })

      return dbRes.data
    } catch (err) {
      errorMsg.value = err.message || '上传失败'
      console.error('上传异常：', err)
      throw err
    } finally {
      uploading.value = false
    }
  }

  /**
   * 删除文件（云端+数据库同步删除）
   * @param {number} fileId 数据库ID
   */
  const removeFile = async (fileId) => {
    if (!fileId) {
      errorMsg.value = '文件ID不能为空'
      throw new Error(errorMsg.value)
    }
    deleting.value = true
    errorMsg.value = ''
    try {
      await $fetch('/api/file/delete', {
        method: 'DELETE',
        body: { id: fileId }
      })
      return true
    } catch (err) {
      errorMsg.value = err.message || '删除失败'
      console.error('删除异常：', err)
      throw err
    } finally {
      deleting.value = false
    }
  }

  return {
    uploading,
    deleting,
    errorMsg,
    upload,
    removeFile
  }
}