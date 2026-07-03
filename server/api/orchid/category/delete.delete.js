export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const catId = Number(id)
  if (!catId) throw createError({ statusCode: 400, message: '分类ID不能为空' })

  const category = await prisma.orchidCategory.findUnique({
    where: { id: catId },
    include: { _count: { select: { orchids: true } } }
  })

  if (!category) throw createError({ statusCode: 404, message: '分类不存在' })
  if (category._count.orchids > 0) {
    throw createError({ statusCode: 400, message: '该分类下存在兰花，禁止删除' })
  }

  await prisma.orchidCategory.delete({ where: { id: catId } })
  return { success: true, msg: '删除成功' }
})