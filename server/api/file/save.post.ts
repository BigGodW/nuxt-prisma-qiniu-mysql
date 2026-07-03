
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { key, filename, size, mimeType } = body

  if (!key || !filename) {
    throw createError({ statusCode: 400, message: '参数缺失' })
  }
  const url = getFileUrl(key)

  const fileRecord = await prisma.file.create({
    data: {
      key,
      url,
      filename,
      size: Number(size),
      mimeType
    }
  })

  return {
    success: true,
    data: fileRecord
  }
})