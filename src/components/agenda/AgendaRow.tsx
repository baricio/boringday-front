import { agendaNote, formatPrice, timeLabel, titleOf } from '../../lib/format.ts'
import type { Option } from '../../lib/option.ts'
import { ExperiencePhoto } from '../experience/ExperiencePhoto.tsx'
import { SmallFace } from '../face/Face.tsx'

type AgendaRowProps = {
  option: Option
  now: number
  showCity: boolean
}

export function AgendaRow({ option, now, showCity }: AgendaRowProps) {
  const title = titleOf(option)

  return (
    <li className="relative grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-stone-200 py-5 lg:grid-cols-[7rem_11rem_1fr_auto_6.625rem] lg:items-center lg:gap-x-6">
      <div className="row-span-4 flex h-26 items-center justify-center self-start overflow-hidden rounded-lg bg-amber-300 lg:order-2 lg:row-span-1 lg:h-28">
        <ExperiencePhoto src={option.image} fallback={<SmallFace className="w-18" />} isLazy />
      </div>
      <p className="mb-1 text-2xl/7.5 font-bold lg:order-1 lg:m-0 lg:font-display lg:text-[2rem]/9">
        {timeLabel(option, now)}
      </p>
      <div className="min-w-0 lg:order-3 lg:max-w-95.5">
        <h3 className="text-lg/6 font-bold wrap-break-word lg:text-xl/6.5">{title}</h3>
        <p className="mt-1 text-stone-600">{agendaNote(option, now, showCity)}</p>
      </div>
      <p className="mt-1 font-semibold lg:order-4 lg:m-0">{formatPrice(option) ?? 'Ver preço'}</p>
      {option.url !== null && (
        // On small screens there is no button in the design: the link covers the whole row.
        <a
          href={option.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Quero ir: ${title} (abre em outra aba)`}
          className="absolute inset-0 rounded-lg lg:static lg:order-5 lg:flex lg:min-h-13 lg:items-center lg:justify-center lg:border-2 lg:border-stone-950 lg:bg-white lg:font-semibold lg:hover:bg-stone-200"
        >
          <span className="hidden lg:inline">Quero ir</span>
        </a>
      )}
    </li>
  )
}
