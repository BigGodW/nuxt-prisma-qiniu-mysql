export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode: 400, message: 'ID不能为空' })

  const t = await prisma.orchidType.findUnique({
    where: { id: num },
    include: { _count: { select: { orchids: true } } }
  })
  if (!t) throw createError({ statusCode: 404, message: '瓣型不存在' })
  if (t._count.orchids > 0) throw createError({ statusCode: 400, message: '该瓣型下存在兰花，禁止删除' })

  await prisma.orchidType.delete({ where: { id: num } })
  return { success: true, msg: '删除成功' }
})