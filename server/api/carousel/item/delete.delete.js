export default defineEventHandler(async (event) => {
  const { id } = await readBody(event)
  const itemId = Number(id)
  await prisma.carouselItem.delete({ where: { id: itemId } })
  return { success: true, msg: '轮播图删除成功' }
})