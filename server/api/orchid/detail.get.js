export default defineEventHandler(async (event) => {
  const { id } = getQuery(event)
  const num = Number(id)
  if (!num) throw createError({ statusCode:400, message:'ID不能为空' })
  const data = await prisma.orchid.findUnique({
    where: { id: num },
    include: { category: true, types: true }
  })
  if (!data) throw createError({ statusCode:404, message:'数据不存在' })
  return { success: true, data }
})