export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, name, sort, description, img } = body
  const num = Number(id)
  if (!num || !name) throw createError({ statusCode: 400, message: '参数缺失' })

  const data = await prisma.orchidCategory.update({
    where: { id: num },
    data: { name, sort, description, img }
  })
  return { success: true, data }
})