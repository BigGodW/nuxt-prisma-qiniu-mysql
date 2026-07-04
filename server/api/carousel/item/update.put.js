export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, groupId, title, link, imgKey, sort, enabled } = body
  const itemId = Number(id)
  if (!itemId || !groupId || !imgKey) throw createError({ statusCode: 400, message: '参数缺失' })
  const data = await prisma.carouselItem.update({
    where: { id: itemId },
    data: {
      groupId: Number(groupId),
      title,
      link,
      imgKey,
      sort: Number(sort),
      enabled
    },
    include: { group: true }
  })
  return { success: true, data }
})