import type { Experience } from '../data/experiences.ts'
import { DAY, HOUR, MINUTE, hourOf, startOfDay } from './brazilTime.ts'

/** What an experience has today, in milliseconds. `null` means unknown. */
export type Session = {
  start: number | null
  end: number | null
  /** When a run of several days ends. `null` for a single session. */
  runsUntil: number | null
}

export type Period = 'Agora' | 'Manhã' | 'Tarde' | 'Noite' | 'Sem horário'

const PERIODS: Period[] = ['Agora', 'Manhã', 'Tarde', 'Noite', 'Sem horário']

/**
 * The API only has the first and the last moment of a run of several days. This assumes that it repeats
 * every day at the time it first started, until the time of day of its last moment.
 */
export function todaySession(experience: Pick<Experience, 'startsAt' | 'endsAt'>, now: number): Session {
  const start = toTime(experience.startsAt)
  const end = toTime(experience.endsAt)

  if (start === null || end === null || end - start < DAY) {
    return { start, end, runsUntil: null }
  }

  const today = startOfDay(now)
  const todayStart = today + (start - startOfDay(start))
  const todayEnd = today + (end - startOfDay(end))

  return { start: todayStart, end: todayEnd > todayStart ? todayEnd : null, runsUntil: end }
}

export function isOngoing({ start, end }: Session, now: number) {
  return end !== null && end > now && (start === null || start <= now)
}

/** Whether it is too late to go. Without a known end, that is when it starts. */
export function isFinished(session: Session, now: number) {
  if (session.runsUntil !== null && session.runsUntil <= now) {
    return true
  }

  const limit = session.end ?? session.start

  return limit !== null && limit <= now
}

export function periodOf(session: Session, now: number): Period {
  if (isOngoing(session, now)) {
    return 'Agora'
  }

  if (session.start === null) {
    return 'Sem horário'
  }

  const hour = hourOf(session.start)

  if (hour < 12) {
    return 'Manhã'
  }

  return hour < 18 ? 'Tarde' : 'Noite'
}

/** Groups what can still be done today by period, each one in order of time. Empty periods are left out. */
export function groupByPeriod<T extends Pick<Experience, 'startsAt' | 'endsAt'>>(experiences: T[], now: number) {
  const items = experiences
    .map((experience) => ({ experience, session: todaySession(experience, now) }))
    .filter(({ session }) => !isFinished(session, now))
    .map((item) => ({ ...item, period: periodOf(item.session, now) }))

  return PERIODS.map((period) => ({
    period,
    experiences: items
      .filter((item) => item.period === period)
      .sort((a, b) => sortTime(a.session, period) - sortTime(b.session, period))
      .map((item) => item.experience),
  })).filter((group) => group.experiences.length > 0)
}

function sortTime({ start, end }: Session, period: Period) {
  return (period === 'Agora' ? end : start) ?? 0
}

function toTime(value: string | null) {
  const time = value === null ? NaN : Date.parse(value)

  return Number.isNaN(time) ? null : time
}

/** Minutes until it starts, when that is within the next hour. */
export function minutesToStart({ start }: Session, now: number) {
  return start !== null && start > now && start - now <= HOUR ? Math.ceil((start - now) / MINUTE) : null
}
