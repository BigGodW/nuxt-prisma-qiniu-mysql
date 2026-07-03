export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode: 400, message: 'ID不能为空' })

  await prisma.orchid.delete({ where: { id: num } })
  return { success: true, msg: '兰花记录删除成功（图片文件保留，需单独调用文件删除接口清理）' }
})