import { homeNote, timeLabel, titleOf } from '../../lib/format.ts'
import type { Option } from '../../lib/option.ts'
import { EventLink } from '../ui/Action.tsx'

type ActiveOptionProps = {
  option: Option
  now: number
  showCity: boolean
}

export function ActiveOption({ option, now, showCity }: ActiveOptionProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex min-w-0 flex-1 items-center gap-4 lg:gap-5">
        <p className="shrink-0 font-display text-[2.5rem]/11">{timeLabel(option, now)}</p>
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-xl/6.5 font-bold wrap-break-word">{titleOf(option)}</h2>
          <p>{homeNote(option, now, showCity)}</p>
        </div>
      </div>
      {option.url !== null && (
        <EventLink href={option.url} label={`Quero ir: ${titleOf(option)} (abre em outra aba)`}>
          Quero ir
        </EventLink>
      )}
    </div>
  )
}
