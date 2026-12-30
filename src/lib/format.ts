import { atTime, formatDate, formatTime, startOfDay } from './brazilTime.ts'
import type { Option } from './option.ts'
import { isOngoing, minutesToStart, todaySession, type Session } from './schedule.ts'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// Names with the preposition they need in "Ver evento …" and "Veja o preço …".
const SOURCES: Record<string, string> = { sympla: 'na Sympla' }

/** "na Sympla", from the `source` of the API. */
export function atSource(source: string) {
  return SOURCES[source] ?? `em ${source.charAt(0).toUpperCase()}${source.slice(1)}`
}

export function titleOf(option: Option) {
  return option.title ?? 'Evento sem título'
}

export function formatPrice(option: Option) {
  return option.price.from === null ? null : currency.format(option.price.from / 100)
}

/** "15h", or "até 18h" when it has already started. */
export function timeLabel(option: Option, now: number) {
  const session = todaySession(option, now)

  if (session.end !== null && (session.start === null || isOngoing(session, now))) {
    return `até ${formatTime(session.end)}`
  }

  return session.start === null ? 'Hoje' : formatTime(session.start)
}

/** The line under the title on the home: "Começa em 40 minutos, R$ 60,00". */
export function homeNote(option: Option, now: number, showCity: boolean) {
  const note = showCity
    ? `Em ${option.city.name}`
    : (startNote(option, now) ?? progressNote(todaySession(option, now), now))

  return sentence(note, formatPrice(option) ?? 'ver preço')
}

/** The line under the title in the agenda: "Em Campinas, termina às 19h". */
export function agendaNote(option: Option, now: number, showCity: boolean) {
  return sentence(showCity ? `Em ${option.city.name}` : null, progressNote(todaySession(option, now), now))
}

/** The "Quando" of the details, or `null` when the time is unknown. */
export function whenLabel(option: Option, now: number) {
  const { start, end } = todaySession(option, now)

  if (start === null || start < startOfDay(now)) {
    return end === null ? null : `Hoje, até ${formatTime(end)}`
  }

  if (end === null || startOfDay(end) > startOfDay(now)) {
    return `Hoje, ${atTime(start)}`
  }

  return `Hoje, ${atTime(start).replace('à', 'da')} ${atTime(end)}`
}

export function whenNote(option: Option, now: number) {
  const { end, runsUntil } = todaySession(option, now)

  if (runsUntil !== null) {
    return runNote(runsUntil)
  }

  return startNote(option, now) ?? (end !== null && startOfDay(end) > startOfDay(now) ? endNote(end, now) : null)
}

function startNote(option: Option, now: number) {
  const minutes = minutesToStart(todaySession(option, now), now)

  return minutes === null ? null : `Começa em ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`
}

function progressNote(session: Session, now: number) {
  if (session.runsUntil !== null) {
    return runNote(session.runsUntil)
  }

  if (isOngoing(session, now)) {
    return session.start === null ? null : `Começou ${atTime(session.start)}`
  }

  return session.end === null ? null : endNote(session.end, now)
}

function runNote(runsUntil: number) {
  return `Em cartaz até ${formatDate(runsUntil)}`
}

function endNote(end: number, now: number) {
  return `Termina ${startOfDay(end) > startOfDay(now) ? 'amanhã ' : ''}${atTime(end)}`
}

function sentence(...parts: (string | null)[]) {
  const text = parts
    .filter((part) => part !== null)
    .map((part, index) => (index === 0 ? part : part.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase())))
    .join(', ')

  return text.charAt(0).toUpperCase() + text.slice(1)
}
