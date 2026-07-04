export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, key, sort = 0, description, enabled = true } = body
  if (!name || !key) throw createError({ statusCode: 400, message: '名称、标识key必填' })
  const data = await prisma.carouselGroup.create({
    data: { name, key, sort: Number(sort), description, enabled }
  })
  return { success: true, data }
})