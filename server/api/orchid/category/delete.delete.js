export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode: 400, message: 'ID不能为空' })

  const cat = await prisma.orchidCategory.findUnique({
    where: { id: num },
    include: { _count: { select: { types: true, orchids: true } } }
  })
  if (!cat) throw createError({ statusCode: 404, message: '分类不存在' })
  if (cat._count.types > 0 || cat._count.orchids > 0) {
    throw createError({ statusCode: 400, message: '存在关联瓣型/兰花，禁止删除' })
  }

  await prisma.orchidCategory.delete({ where: { id: num } })
  return { success: true, msg: '删除成功' }
})