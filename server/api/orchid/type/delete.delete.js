export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const typeId = Number(id)
  if (!typeId) throw createError({ statusCode: 400, message: '瓣型ID不能为空' })

  const typeInfo = await prisma.orchidType.findUnique({
    where: { id: typeId },
    include: { _count: { select: { orchids: true } } }
  })

  if (!typeInfo) throw createError({ statusCode: 404, message: '瓣型不存在' })
  if (typeInfo._count.orchids > 0) {
    throw createError({ statusCode: 400, message: '该瓣型已被兰花使用，禁止删除' })
  }

  await prisma.orchidType.delete({ where: { id: typeId } })
  return { success: true, msg: '删除成功' }
})