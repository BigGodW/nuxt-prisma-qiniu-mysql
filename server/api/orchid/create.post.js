
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const {
    name, code, categoryId, typeIds = [],
    price, stock = 0, origin, description, imageKeys = []
  } = body

  if (!name || !categoryId) throw createError({ statusCode: 400, message: '品名、分类必填' })
  if (!Array.isArray(typeIds) || typeIds.length === 0) throw createError({ statusCode:400, message:'至少选择一个瓣型' })

  const data = await prisma.orchid.create({
    data: {
      name,
      code,
      categoryId: Number(categoryId),
      price: Number(price || 0),
      stock: Number(stock),
      origin,
      description,
      imageKeys,
      types: { connect: typeIds.map(id => ({ id: Number(id) })) }
    },
    include: { category: true, types: true }
  })
  return { success: true, data }
})