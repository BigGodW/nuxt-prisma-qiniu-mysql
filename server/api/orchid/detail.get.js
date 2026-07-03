export default defineEventHandler(async (event) => {
  const { id } = getQuery(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode: 400, message: '兰花ID不能为空' })

  const data = await prisma.orchid.findUnique({
    where: { id: num },
    include: { category: true, type: true }
  })
  if (!data) throw createError({ statusCode: 404, message: '兰花不存在' })
  return { success: true, data }
})