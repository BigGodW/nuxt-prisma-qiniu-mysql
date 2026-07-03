export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const page = Number(q.page) || 1
  const pageSize = Number(q.pageSize) || 10
  const skip = (page - 1) * pageSize

  const where = {}
  if (q.categoryId) where.categoryId = Number(q.categoryId)
  if (q.typeId) where.typeId = Number(q.typeId)
  if (q.keyword) where.name = { contains: q.keyword }

  const [list, total] = await Promise.all([
    prisma.orchid.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      include: {
        category: { select: { id, name } },
        type: { select: { id, name } }
      }
    }),
    prisma.orchid.count({ where })
  ])

  return {
    success: true,
    data: list,
    total,
    page,
    pageSize,
    totalPage: Math.ceil(total / pageSize)
  }
})