export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { categoryId, name, sort = 0, description, img } = body
  if (!categoryId || !name) throw createError({ statusCode: 400, message: '分类ID、名称必填' })

  const data = await prisma.orchidType.create({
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