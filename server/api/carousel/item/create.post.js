export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { groupId, title, link, imgKey, sort = 0, enabled = true } = body
  if (!groupId || !imgKey) throw createError({ statusCode: 400, message: '分组、图片必填' })
  const data = await prisma.carouselItem.create({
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