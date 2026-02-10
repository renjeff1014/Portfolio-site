import { WorkTimelineItem } from "../../assets/lib/types"

type Props = {
  item: WorkTimelineItem
  isLast?: boolean
}

export default function TimelineItem({ item, isLast }: Props) {
  return (
    <div className="relative flex gap-6 pb-12">
      {/* line */}
      {!isLast && (
        <span className="absolute left-[9px] top-6 h-full w-px bg-gradient-to-b from-neutral-400/40 to-transparent dark:from-neutral-600/40" />
      )}

      {/* dot */}
      <span className="relative z-10 mt-1 h-5 w-5 rounded-full border border-neutral-400 bg-background dark:border-neutral-600" />

      {/* content */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold">{item.role}</h3>
          <span className="text-sm text-neutral-500">@ {item.company}</span>
        </div>

        <p className="text-sm text-neutral-500">{item.period}</p>

        <ul className="list-disc space-y-1 pl-4 text-sm text-neutral-600 dark:text-neutral-400">
          {item.description.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-2">
          {item.tech.map(t => (
            <span
              key={t}
              className="rounded-md border border-neutral-300 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
