import { useState } from 'react'
import type { Place, Today } from '../../hooks/useToday.ts'
import { formatWeekdayAndDate } from '../../lib/brazilTime.ts'
import { groupByPeriod, type Period } from '../../lib/schedule.ts'
import { Header } from '../layout/Header.tsx'
import { ActionButton } from '../ui/Action.tsx'
import { AgendaRow } from './AgendaRow.tsx'

type AgendaScreenProps = {
  place: Place
  today: Today
  now: number
  onBack: () => void
}

export function AgendaScreen({ place, today, now, onBack }: AgendaScreenProps) {
  const [selected, setSelected] = useState<Period | null>(null)
  const groups = groupByPeriod(today.options, now)
  const total = groups.reduce((sum, group) => sum + group.experiences.length, 0)
  // A period can run out while the page is open.
  const filter = groups.some((group) => group.period === selected) ? selected : null
  const visibleGroups = filter === null ? groups : groups.filter((group) => group.period === filter)

  return (
    <div className="min-h-svh bg-white">
      <div className="bg-amber-300 px-5 py-5 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Header>
            <ActionButton variant="secondary" onClick={onBack}>
              Voltar ao sorteio
            </ActionButton>
          </Header>
        </div>
      </div>
      <main className="px-5 pt-8 pb-12 lg:px-20 lg:pt-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:gap-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1
                ref={focusOnMount}
                tabIndex={-1}
                className="font-display text-[2.5rem]/10.5 lg:text-[3rem]/13"
              >
                {today.isNearby ? 'Hoje perto de' : 'Hoje em'} {place.city.name}
              </h1>
              <p className="mt-1 text-stone-600">
                {today.isNearby
                  ? 'Não achamos nada na sua cidade hoje, então buscamos nas vizinhas.'
                  : formatWeekdayAndDate(now)}
              </p>
            </div>
            <div
              role="group"
              aria-label="Filtrar por período"
              className="-mx-5 -my-1.5 flex gap-2 overflow-x-auto px-5 py-1.5 lg:m-0 lg:overflow-visible lg:p-0"
            >
              <PeriodChip isSelected={filter === null} onClick={() => setSelected(null)}>
                {`Tudo ${total}`}
              </PeriodChip>
              {groups.map(({ period, experiences }) => (
                <PeriodChip key={period} isSelected={filter === period} onClick={() => setSelected(period)}>
                  {`${period} ${experiences.length}`}
                </PeriodChip>
              ))}
            </div>
          </div>
          {total === 0 && <p>Por hoje acabou. Volte amanhã.</p>}
          {visibleGroups.map(({ period, experiences }) => (
            <section
              key={period}
              aria-labelledby={`period-${period}`}
              className="border-t-2 border-stone-950 xl:flex xl:gap-10"
            >
              <div className="flex items-center justify-between pt-3 xl:w-60 xl:shrink-0 xl:flex-col xl:items-start xl:justify-start xl:gap-1 xl:pt-5">
                <h2 id={`period-${period}`} className="font-display text-[2rem]/9 lg:text-[2.5rem]/11">
                  {period}
                </h2>
                <p className="text-stone-600">
                  {experiences.length} {experiences.length === 1 ? 'opção' : 'opções'}
                </p>
              </div>
              <ul className="min-w-0 flex-1">
                {experiences.map((option) => (
                  <AgendaRow key={option.id} option={option} now={now} showCity={today.isNearby} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}

type PeriodChipProps = {
  isSelected: boolean
  onClick: () => void
  children: string
}

function PeriodChip({ isSelected, onClick, children }: PeriodChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={`min-h-11 shrink-0 rounded-full border px-4 font-semibold ${
        isSelected ? 'border-stone-950 bg-stone-950 text-white' : 'border-stone-600 bg-white hover:bg-stone-200'
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

/** The link that led here is gone, so focus moves to the title. */
function focusOnMount(element: HTMLElement | null) {
  element?.focus({ preventScroll: true })
}
