export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const groupId = Number(id)
  const group = await prisma.carouselGroup.findUnique({
    where: { id: groupId },
    include: { _count: { select: { items: true } } }
  })
  if (!group) throw createError({ statusCode: 404, message: '分组不存在' })
  // 级联删除所有轮播图
  await prisma.carouselGroup.delete({ where: { id: groupId } })
  return { success: true, msg: '删除成功，下属轮播图已清空' }
})