export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode:400, message:'ID不能为空' })
  await prisma.orchid.delete({ where: { id: num } })
  return { success: true, msg: '删除成功' }
})