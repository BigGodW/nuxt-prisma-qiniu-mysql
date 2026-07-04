export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const where = {}
  if (q.groupId) where.groupId = Number(q.groupId)
  const list = await prisma.carouselItem.findMany({
    where,
    orderBy: { sort: 'asc' },
    include: {
      group: {
        select: {
          id: true,
          name: true,
          key: true
        }
      }
    }
  })
  return { success: true, data: list }
})