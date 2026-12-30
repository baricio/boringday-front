import type { RefObject } from 'react'
import { timeLabel, titleOf } from '../../lib/format.ts'
import type { Option } from '../../lib/option.ts'
import { SmallFace } from '../face/Face.tsx'
import { ExperiencePhoto } from './ExperiencePhoto.tsx'

type OptionPickersProps = {
  ref: RefObject<HTMLUListElement | null>
  options: Option[]
  activeIndex: number
  now: number
  onPick: (index: number) => void
}

export function OptionPickers({ ref, options, activeIndex, now, onPick }: OptionPickersProps) {
  return (
    <ul ref={ref} className="grid grid-cols-3 gap-3 lg:gap-6">
      {options.map((option, index) => {
        const isActive = index === activeIndex

        return (
          <li key={option.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-current={isActive}
              className={`flex w-full flex-col items-center gap-1 rounded-lg border-2 border-stone-950 px-1.5 pt-2 pb-1.5 lg:flex-row lg:gap-4 lg:px-3 lg:py-2.5 lg:text-left ${
                isActive ? 'bg-stone-950 text-white' : 'bg-white hover:bg-stone-200'
              }`}
              onClick={() => onPick(index)}
            >
              <span className="flex h-13 w-full md:h-24 items-center justify-center overflow-hidden rounded bg-amber-300 lg:h-20 lg:w-26 lg:shrink-0">
                <ExperiencePhoto src={option.image} fallback={<SmallFace className="w-14.25" />} />
              </span>
              <span className="min-w-0 max-w-full">
                <span className="block truncate text-lg/6 font-bold lg:text-2xl/7.5">{timeLabel(option, now)}</span>
                <span className="sr-only font-semibold lg:not-sr-only lg:line-clamp-2">{titleOf(option)}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
