import { useEffect, useState } from 'react'
import { DRAW_SIZE, drawOptions } from '../lib/draw.ts'
import type { Option } from '../lib/option.ts'

const YAWN_DURATION = 900

type Draw = {
  current: Option[]
  /** Every option drawn since the start, including the current ones. */
  seen: ReadonlySet<string>
  /** How many draws there were before this one. */
  round: number
  /**
   * How far the person moved from the first option. It keeps growing past the last one, which lets
   * the carousel go around without rewinding.
   */
  turn: number
  /** Whether the person already moved from the first option of this draw. */
  hasMoved: boolean
}

export type DrawState = ReturnType<typeof useDraw>

/** The options on the screen, which one is active, and the draw of the next ones. */
export function useDraw(options: Option[]) {
  const [draw, setDraw] = useState(() => pick(options, new Set(), 0))
  const [next, setNext] = useState<Draw | null>(null)
  const { current, turn } = draw

  useEffect(() => {
    if (next === null) {
      return
    }

    const timer = setTimeout(() => {
      setDraw(next)
      setNext(null)
    }, YAWN_DURATION)

    return () => clearTimeout(timer)
  }, [next])

  function drawAgain() {
    if (next !== null) {
      return
    }

    const picked = pick(options, draw.seen, draw.round + 1)

    // Without anything new there is no reason to yawn.
    if (picked.current.length === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDraw(picked)
    } else {
      setNext(picked)
    }
  }

  function step(delta: number) {
    setDraw((shown) => ({ ...shown, turn: shown.turn + delta, hasMoved: true }))
  }

  const activeIndex = current.length === 0 ? 0 : wrap(turn, current.length)

  return {
    current,
    activeIndex,
    active: current.at(activeIndex) as Option | undefined,
    turn,
    round: draw.round,
    hasMoved: draw.hasMoved,
    seenCount: draw.seen.size,
    isDrawing: next !== null,
    /** How many options are about to show up. */
    nextCount: next?.current.length ?? 0,
    canDraw: options.length > DRAW_SIZE,
    step,
    select: (index: number) => step(shortestStep(index - activeIndex, current.length)),
    drawAgain,
    restart: () => setDraw(pick(options, new Set(), draw.round + 1)),
  }
}

export function wrap(turn: number, size: number) {
  return ((turn % size) + size) % size
}

/** From the first of three to the last is one step back, not two forward. */
function shortestStep(delta: number, size: number) {
  return size === 3 && Math.abs(delta) === 2 ? -delta / 2 : delta
}

function pick(options: Option[], seen: ReadonlySet<string>, round: number): Draw {
  const current = drawOptions(options, seen, Date.now())

  return {
    current,
    seen: new Set([...seen, ...current.map((option) => option.id)]),
    round,
    turn: 0,
    hasMoved: false,
  }
}
