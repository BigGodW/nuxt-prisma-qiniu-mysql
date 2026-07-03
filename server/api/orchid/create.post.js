export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const {
    name,
    code,
    categoryId,
    typeId,
    price,
    stock = 0,
    origin,
    description,
    imageKeys = []
  } = body

  if (!name || !categoryId || !typeId) {
    throw createError({ statusCode: 400, message: '品名、分类、瓣型必填' })
  }

  const data = await prisma.orchid.create({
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
    include: {
      category: true,
      type: true
    }
  })
  return { success: true, data }
})