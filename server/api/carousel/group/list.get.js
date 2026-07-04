export default defineEventHandler(async () => {
  const list = await prisma.carouselGroup.findMany({
    orderBy: { sort: 'asc' },
    include: {
      _count: { select: { items: true } }
    }
  })
  return { success: true, data: list }
})