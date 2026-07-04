export default defineEventHandler(async (event) => {
  const { key } = getQuery(event)
  if (!key) throw createError({ statusCode: 400, message: '缺少分组标识key' })
  const group = await prisma.carouselGroup.findUnique({
    where: { key, enabled: true },
    include: {
      items: {
        where: { enabled: true },
        orderBy: { sort: 'asc' }
      }
    }
  })
  return { success: true, data: group || null }
})