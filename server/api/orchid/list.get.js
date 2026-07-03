
export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const page = Number(q.page) || 1
  const pageSize = Number(q.pageSize) || 10
  const skip = (page - 1) * pageSize
  const where = {}

  if (q.categoryId) where.categoryId = Number(q.categoryId)
  if (q.keyword) where.name = { contains: q.keyword }

  const [list, total] = await Promise.all([
    prisma.orchid.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      // 修复：每个字段必须写 : true
      include: {
        category: {
          select: { id: true, name: true }
        },
        types: true
      }
    }),
    prisma.orchid.count({ where })
  ])
  return { success: true, data: list, total, page, pageSize }
})