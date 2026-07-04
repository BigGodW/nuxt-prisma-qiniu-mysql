export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, name, key, sort, description, enabled } = body
  const groupId = Number(id)
  if (!groupId || !name || !key) throw createError({ statusCode: 400, message: '参数缺失' })
  const data = await prisma.carouselGroup.update({
    where: { id: groupId },
    data: { name, key, sort: Number(sort), description, enabled }
  })
  return { success: true, data }
})