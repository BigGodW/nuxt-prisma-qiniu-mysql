export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const {
    id,
    name,
    code,
    categoryId,
    typeId,
    price,
    stock,
    origin,
    description,
    imageKeys = []
  } = body
  const num = Number(id)
  if (!num || !name || !categoryId || !typeId) {
    throw createError({ statusCode: 400, message: '必填参数缺失' })
  }

  const data = await prisma.orchid.update({
    where: { id: num },
    data: {
      name,
      code,
      categoryId: Number(categoryId),
      typeId: Number(typeId),
      price: Number(price),
      stock: Number(stock),
      origin,
      description,
      imageKeys
    },
    include: { category: true, type: true }
  })
  return { success: true, data }
})