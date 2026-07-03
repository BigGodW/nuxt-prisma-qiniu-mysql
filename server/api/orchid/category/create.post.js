export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, sort = 0, description, img } = body
  if (!name) throw createError({ statusCode: 400, message: '分类名称必填' })

  const data = await prisma.orchidCategory.create({
    data: { name, sort, description, img }
  })
  return { success: true, data }
})