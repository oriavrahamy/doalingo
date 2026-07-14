import { notFound } from "next/navigation"
import { getTotalSubLessons } from "@/lib/words"
import { Quiz } from "@/components/quiz"

export function generateStaticParams() {
  const total = getTotalSubLessons()
  return Array.from({ length: total }, (_, i) => ({
    lessonId: String(i),
  }))
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>
}) {
  const { lessonId } = await params
  const id = parseInt(lessonId, 10)
  const total = getTotalSubLessons()

  if (isNaN(id) || id < 0 || id >= total) {
    notFound()
  }

  return <Quiz subLessonId={id} />
}
