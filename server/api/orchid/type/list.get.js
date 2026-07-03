export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const where = {}
  if (q.categoryId) where.categoryId = Number(q.categoryId)

  const list = await prisma.orchidType.findMany({
    where,
    orderBy: { sort: 'asc' },
    include: { category: { select: { id, name } } }
  })
  return { success: true, data: list }
})