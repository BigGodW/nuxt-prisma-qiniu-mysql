
import qiniu from 'qiniu'

// 七牛云配置
const accessKey = process.env.QINIU_ACCESS_KEY!
const secretKey = process.env.QINIU_SECRET_KEY!
const bucket = process.env.QINIU_BUCKET!
const domain = process.env.QINIU_DOMAIN!

// 初始化七牛云配置
const mac = new qiniu.auth.digest.Mac(accessKey, secretKey)
const config = new qiniu.conf.Config()
config.zone = qiniu.zone.Zone_z0


/**
 * 获取七牛云上传凭证
 */
export function getQiniuToken() {
  const putPolicy = new qiniu.rs.PutPolicy({
    scope: bucket,
    expires: 3600 // 1小时过期
  })
  return putPolicy.uploadToken(mac)
}
// 获取图片
export function getFileUrl(key: string) {
  return `${domain}${key}`
}

/**
 * 删除七牛云文件
 */
export async function deleteQiniuFile(key: string) {
  const bucketManager = new qiniu.rs.BucketManager(mac, config)
  return new Promise((resolve, reject) => {
    bucketManager.delete(bucket, key, (err, respBody, respInfo) => {
      if (err) reject(err)
      else resolve(respInfo.statusCode === 200)
    })
  })
}