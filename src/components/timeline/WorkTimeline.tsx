import TimelineItem from "./TimelineItem"
import { workTimeline } from "../../assets/lib/workTimeline"

export default function WorkTimeline() {
  return (
    <section className="relative mx-auto max-w-4xl px-4">
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight">
          Work Experience
        </h2>
        <p className="mt-2 text-neutral-500">
          A quick overview of my professional journey
        </p>
      </div>

      <div className="relative">
        {workTimeline.map((item, idx) => (
          <TimelineItem
            key={item.id}
            item={item}
            isLast={idx === workTimeline.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
