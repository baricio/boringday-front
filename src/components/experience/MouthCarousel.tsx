import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { wrap } from '../../hooks/useDraw.ts'
import type { Option } from '../../lib/option.ts'
import { ExperiencePhoto } from './ExperiencePhoto.tsx'

const SWIPE_DISTANCE = 40
const CLICK_TOLERANCE = 8

type MouthCarouselProps = {
  options: Option[]
  turn: number
  /** Accessible name of the button that opens the details. */
  label: string
  /** Closes the mouth, while the next options are drawn. */
  isClosing: boolean
  /** Opens the mouth when it shows up, after a draw. */
  isOpening: boolean
  onStep: (delta: number) => void
  onOpen: () => void
}

/**
 * The photo of the active option in the mouth. On small screens the neighbours peek at the edges and
 * the mouth can be dragged. A single button covers it, so focus survives a change of option.
 */
export function MouthCarousel({ options, turn, label, isClosing, isOpening, onStep, onOpen }: MouthCarouselProps) {
  const [drag, setDrag] = useState<number | null>(null)
  const dragStart = useRef<number | null>(null)
  const wasDragged = useRef(false)

  function handlePointerDown(event: PointerEvent) {
    if (options.length > 1 && event.isPrimary && event.button === 0) {
      dragStart.current = event.clientX
      wasDragged.current = false
    }
  }

  function handlePointerMove(event: PointerEvent) {
    if (dragStart.current === null) {
      return
    }

    const distance = event.clientX - dragStart.current

    if (wasDragged.current || Math.abs(distance) > CLICK_TOLERANCE) {
      wasDragged.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setDrag(distance)
    }
  }

  function handlePointerUp() {
    if (drag !== null && Math.abs(drag) > SWIPE_DISTANCE) {
      onStep(drag < 0 ? 1 : -1)
    }

    endDrag()
  }

  function endDrag() {
    dragStart.current = null
    setDrag(null)
  }

  function handleClick() {
    if (!wasDragged.current) {
      onOpen()
    }

    wasDragged.current = false
  }

  return (
    <>
      {slotsAround(turn, options.length).map((slot) => {
        const offset = slot - turn
        const style = { '--offset': offset, '--drag': drag ?? 0, '--scale': offset === 0 ? 1 : 0.755 }

        return (
          <div
            key={slot}
            className={`mouth-slot absolute inset-0 ${offset === 0 ? 'z-1' : 'lg:hidden'}`}
            style={(drag === null ? style : { ...style, transition: 'none' }) as CSSProperties}
          >
            <div className={`size-full origin-[50%_42%] ${animationOf(isClosing, isOpening)}`}>
              <div className="size-full overflow-hidden rounded-[50%] border-10 border-stone-950 bg-stone-950 lg:border-16">
                <ExperiencePhoto src={options[wrap(slot, options.length)].image} />
              </div>
            </div>
          </div>
        )
      })}
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        disabled={isClosing}
        className="absolute inset-0 z-2 size-full touch-pan-y rounded-[50%]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={endDrag}
        onClick={handleClick}
      />
    </>
  )
}

/** The active slot and the ones that may show up at its sides. Two options do not go around. */
function slotsAround(turn: number, size: number) {
  const first = turn - wrap(turn, size)

  return size < 3
    ? Array.from({ length: size }, (_, index) => first + index)
    : [turn - 2, turn - 1, turn, turn + 1, turn + 2]
}

function animationOf(isClosing: boolean, isOpening: boolean) {
  if (isClosing) {
    return 'animate-mouth-close'
  }

  return isOpening ? 'animate-mouth-open motion-reduce:animate-none' : ''
}
