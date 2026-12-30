import type { Option } from './option.ts'
import { isFinished, todaySession } from './schedule.ts'

export const DRAW_SIZE = 3

/**
 * Draws up to three options that were not seen yet and are not over, at different start times when
 * possible. An empty result means that everything was seen.
 */
export function drawOptions(options: Option[], seen: ReadonlySet<string>, now: number, random = Math.random): Option[] {
  const candidates = shuffle(
    options.filter((option) => !seen.has(option.id) && !isFinished(todaySession(option, now), now)),
    random,
  )
  const times = new Set<number | null>()
  const distinct: Option[] = []
  const repeated: Option[] = []

  for (const option of candidates) {
    const { start } = todaySession(option, now)

    if (times.has(start)) {
      repeated.push(option)
    } else {
      times.add(start)
      distinct.push(option)
    }
  }

  return [...distinct, ...repeated].slice(0, DRAW_SIZE)
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const shuffled = [...items]

  for (let last = shuffled.length - 1; last > 0; last--) {
    const other = Math.floor(random() * (last + 1))
    ;[shuffled[last], shuffled[other]] = [shuffled[other], shuffled[last]]
  }

  return shuffled
}
