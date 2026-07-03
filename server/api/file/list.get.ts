export default defineEventHandler(async () => {
  const list = await prisma.file.findMany({ orderBy: { createdAt: 'desc' } })
  return { success: true, data: list }
})