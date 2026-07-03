export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, name, sort, description, img } = body
  const catId = Number(id)

  if (!catId || !name) {
    throw createError({ statusCode: 400, message: 'ID与分类名称必填' })
  }

  const data = await prisma.orchidCategory.update({
    where: { id: catId },
    data: {
      name,
      sort: Number(sort),
      description,
      img
    }
  })

  return { success: true, data }
})