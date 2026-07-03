export default defineEventHandler(async () => {
  const list = await prisma.orchidCategory.findMany({
    orderBy: { sort: 'asc' },
    include: {
      _count: { select: { orchids: true, types: true } }
    }
  })
  return { success: true, data: list }
})