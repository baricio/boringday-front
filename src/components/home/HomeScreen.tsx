import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import type { DrawState } from '../../hooks/useDraw.ts'
import type { Place, Today } from '../../hooks/useToday.ts'
import { DRAW_SIZE } from '../../lib/draw.ts'
import { titleOf } from '../../lib/format.ts'
import type { Option } from '../../lib/option.ts'
import { ActiveOption } from '../experience/ActiveOption.tsx'
import { MouthCarousel } from '../experience/MouthCarousel.tsx'
import { OptionPickers } from '../experience/OptionPickers.tsx'
import { ClosedMouth, Face } from '../face/Face.tsx'
import { ShuffleIcon } from '../ui/icons.tsx'
import { HomeLayout } from './HomeLayout.tsx'
import { PickerPlaceholders, WaitingCaption } from './HomePlaceholders.tsx'

type HomeScreenProps = {
  location: ReactNode
  place: Place
  today: Today
  draw: DrawState
  active: Option
  now: number
  isDetailsOpen: boolean
  shuffleRef: RefObject<HTMLButtonElement | null>
  agendaLinkRef: RefObject<HTMLButtonElement | null>
  onOpenDetails: () => void
  onOpenAgenda: () => void
}

export function HomeScreen({
  location,
  place,
  today,
  draw,
  active,
  now,
  isDetailsOpen,
  shuffleRef,
  agendaLinkRef,
  onOpenDetails,
  onOpenAgenda,
}: HomeScreenProps) {
  const { current, activeIndex, turn, round, isDrawing, nextCount, canDraw, step, select, drawAgain } = draw
  const pickersRef = useRef<HTMLUListElement>(null)
  const canStep = !isDetailsOpen && !isDrawing && current.length > 1

  useEffect(() => {
    if (!canStep) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key]

      // With a modifier the arrows belong to the browser, such as Alt + Left to go back.
      if (delta === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return
      }

      event.preventDefault()
      step(delta)

      const pickers = [...(pickersRef.current?.querySelectorAll('button') ?? [])]
      const focused = pickers.findIndex((picker) => picker === document.activeElement)

      if (focused !== -1) {
        pickers.at((activeIndex + delta) % pickers.length)?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [canStep, activeIndex, step])

  return (
    <HomeLayout
      location={location}
      notice={noticeFor(today, place)}
      face={
        <Face hasTear={!isDrawing}>
          {isDrawing && <ClosedMouth className="animate-appear" />}
          <MouthCarousel
            key={round}
            options={current}
            turn={turn}
            label={`Ver detalhes: ${titleOf(active)}`}
            isClosing={isDrawing}
            isOpening={round > 0}
            onStep={step}
            onOpen={onOpenDetails}
          />
        </Face>
      }
      caption={
        isDrawing ? (
          <WaitingCaption text={nextCount === 1 ? 'Lá vem outra…' : `Lá vêm outras ${nextCount}…`} />
        ) : (
          <ActiveOption option={active} now={now} showCity={today.isNearby} />
        )
      }
      pickers={
        isDrawing ? (
          <PickerPlaceholders />
        ) : (
          <OptionPickers
            ref={pickersRef}
            options={current}
            activeIndex={activeIndex}
            now={now}
            onPick={(index) => {
              select(index)
              onOpenDetails()
            }}
          />
        )
      }
      actions={
        <>
          {canDraw && (
            <button
              ref={shuffleRef}
              type="button"
              aria-disabled={isDrawing}
              className={`flex min-h-15 w-full items-center justify-center gap-2.5 rounded-full border-3 border-stone-950 px-8 text-xl/6.5 font-bold lg:w-auto ${
                isDrawing ? 'cursor-default' : 'bg-white hover:bg-stone-200'
              }`}
              onClick={drawAgain}
            >
              <ShuffleIcon />
              {isDrawing ? 'Sorteando…' : `Quero outras ${DRAW_SIZE}`}
            </button>
          )}
          {!isDrawing && (
            <button
              ref={agendaLinkRef}
              type="button"
              className="min-h-11 px-2 font-semibold underline underline-offset-3 hover:decoration-2"
              onClick={onOpenAgenda}
            >
              Ver tudo de hoje
            </button>
          )}
        </>
      }
    />
  )
}

function noticeFor({ options, isNearby }: Today, place: Place) {
  if (isNearby) {
    return `Hoje perto de ${place.city.name}: não achamos nada na sua cidade, então buscamos nas vizinhas.`
  }

  if (options.length >= DRAW_SIZE) {
    return null
  }

  return `Hoje só achamos ${options.length} ${options.length === 1 ? 'opção' : 'opções'} por aqui.`
}
