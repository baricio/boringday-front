export const MINUTE = 60_000
export const HOUR = 60 * MINUTE
export const DAY = 24 * HOUR

// The API answers in America/Sao_Paulo, whatever the timezone of the device. Brazil has had no daylight
// saving time since 2019, so the offset is fixed and every day has 24 hours.
const OFFSET = -3 * HOUR

const longDate = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' })
const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', timeZone: 'America/Sao_Paulo' })

export function startOfDay(time: number) {
  return Math.floor((time + OFFSET) / DAY) * DAY - OFFSET
}

export function hourOf(time: number) {
  return Math.floor((time - startOfDay(time)) / HOUR)
}

/** "15h" or "19h30". */
export function formatTime(time: number) {
  const minutes = Math.floor((time - startOfDay(time)) / MINUTE) % 60

  return `${hourOf(time)}h${minutes === 0 ? '' : String(minutes).padStart(2, '0')}`
}

/** "às 15h", or "à 1h30". */
export function atTime(time: number) {
  return `${hourOf(time) === 1 ? 'à' : 'às'} ${formatTime(time)}`
}

/** "30 de dezembro". */
export function formatDate(time: number) {
  return longDate.format(time)
}

/** "Terça, 29 de dezembro". */
export function formatWeekdayAndDate(time: number) {
  const name = weekday.format(time).replace('-feira', '')

  return `${name.charAt(0).toUpperCase()}${name.slice(1)}, ${formatDate(time)}`
}
