
export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  if (!id) {
    throw createError({ statusCode: 400, message: '文件ID不能为空' })
  }

  const file = await prisma.file.findUnique({
    where: { id: Number(id) }
  })
  if (!file) {
    throw createError({ statusCode: 404, message: '文件记录不存在' })
  }

  try {
    // 复用公共删除方法
    await deleteQiniuFile(file.key)
    await prisma.file.delete({ where: { id: Number(id) } })
    return { success: true, message: '文件删除完成' }
  } catch (err) {
    console.error('删除文件异常：', err)
    throw createError({ statusCode: 500, message: '云端或数据库删除失败' })
  }
})