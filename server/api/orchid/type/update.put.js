export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, name, sort, description, img } = body
  const typeId = Number(id)

  if (!typeId || !name) {
    throw createError({ statusCode: 400, message: 'ID与瓣型名称必填' })
  }

  const data = await prisma.orchidType.update({
    where: { id: typeId },
    data: {
      name,
      sort: Number(sort),
      description,
      img
    }
  })

  return { success: true, data }
})