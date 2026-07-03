export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, categoryId, name, sort, description, img } = body
  const num = Number(id)
  if (!num || !name) throw createError({ statusCode: 400, message: '参数缺失' })

  const data = await prisma.orchidType.update({
    where: { id: num },
    data: {
      categoryId: Number(categoryId),
      name,
      sort,
      description,
      img
    },
    include: { category: true }
  })
  return { success: true, data }
})