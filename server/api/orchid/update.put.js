export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const {
    id, name, code, categoryId, typeIds = [],
    price, stock, origin, description, imageKeys = []
  } = body
  const num = Number(id)
  if (!num || !name || !categoryId) throw createError({ statusCode:400, message:'必填参数缺失' })

  const data = await prisma.orchid.update({
    where: { id: num },
    data: {
      name,
      code,
      categoryId: Number(categoryId),
      price: Number(price),
      stock: Number(stock),
      origin,
      description,
      imageKeys,
      types: { set: typeIds.map(i => ({ id: Number(i) })) }
    },
    include: { category: true, types: true }
  })
  return { success: true, data }
})