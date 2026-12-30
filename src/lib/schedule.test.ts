import { describe, expect, it } from 'vitest'
import { sampleExperiences } from '../data/samples.ts'
import { agendaNote, homeNote, timeLabel, whenLabel, whenNote } from './format.ts'
import { toOptions } from './option.ts'
import { groupByPeriod, isFinished, todaySession } from './schedule.ts'

const CAMPINAS = { slug: 'campinas-sp', name: 'Campinas', state: 'SP' }
const NOW = Date.parse('2026-12-29T14:20:00-03:00')

function experience(startsAt: string | null, endsAt: string | null = null) {
  const [option] = toOptions(
    [{ source: 'sympla', title: 'Evento', url: null, location: null, startsAt, endsAt, image: null, price: { from: 6000 } }],
    CAMPINAS,
  )

  return option
}

const exhibition = experience('2026-12-01T10:00:00-03:00', '2027-01-10T18:00:00-03:00')
const play = experience('2026-12-17T19:00:00-03:00', '2026-12-30T19:00:00-03:00')
const workshop = experience('2026-12-29T15:00:00-03:00', '2026-12-29T17:00:00-03:00')
const party = experience('2026-12-29T22:00:00-03:00', '2026-12-30T05:00:00-03:00')
const fair = experience('2026-12-29T10:00:00-03:00', '2026-12-29T20:00:00-03:00')
const unknown = experience(null)

describe('groupByPeriod', () => {
  it('groups by period, in order of time, whatever the timezone of the device', () => {
    const over = experience('2026-12-29T09:00:00-03:00', '2026-12-29T11:00:00-03:00')

    expect(groupByPeriod([party, play, unknown, fair, workshop, exhibition, over], NOW)).toEqual([
      { period: 'Agora', experiences: [exhibition, fair] },
      { period: 'Tarde', experiences: [workshop] },
      { period: 'Noite', experiences: [play, party] },
      { period: 'Sem horário', experiences: [unknown] },
    ])
  })

  it('has a period for the morning', () => {
    const early = Date.parse('2026-12-29T08:00:00-03:00')

    expect(groupByPeriod([fair], early).map(({ period }) => period)).toEqual(['Manhã'])
  })
})

describe('labels', () => {
  it.each([
    ['workshop', workshop, '15h', 'Começa em 40 minutos, R$ 60,00', 'Termina às 17h', 'Hoje, das 15h às 17h', 'Começa em 40 minutos'],
    ['play', play, '19h', 'Em cartaz até 30 de dezembro, R$ 60,00', 'Em cartaz até 30 de dezembro', 'Hoje, às 19h', 'Em cartaz até 30 de dezembro'],
    ['party', party, '22h', 'Termina amanhã às 5h, R$ 60,00', 'Termina amanhã às 5h', 'Hoje, às 22h', 'Termina amanhã às 5h'],
    ['fair', fair, 'até 20h', 'Começou às 10h, R$ 60,00', 'Começou às 10h', 'Hoje, das 10h às 20h', null],
    ['unknown', unknown, 'Hoje', 'R$ 60,00', '', null, null],
  ])('describes the %s', (_, option, time, home, agenda, when, note) => {
    expect(timeLabel(option, NOW)).toBe(time)
    expect(homeNote(option, NOW, false).replace('\u00a0', ' ')).toBe(home)
    expect(agendaNote(option, NOW, false)).toBe(agenda)
    expect(whenLabel(option, NOW)).toBe(when)
    expect(whenNote(option, NOW)).toBe(note)
  })

  it('names the city of what is nearby', () => {
    expect(agendaNote(workshop, NOW, true)).toBe('Em Campinas, termina às 17h')
  })
})

describe('sampleExperiences', () => {
  it.each(['00:01', '08:00', '14:20', '21:40', '23:50', '23:58'])('has enough to do at %s', (time) => {
    const now = Date.parse(`2026-12-29T${time}:00-03:00`)
    const sessions = sampleExperiences(CAMPINAS, now).map((sample) => todaySession(sample, now))

    expect(sessions.filter((session) => !isFinished(session, now)).length).toBeGreaterThan(3)
    expect(sessions.some(({ start }) => start !== null && start > now)).toBe(true)
  })
})
