import { describe, expect, it } from 'vitest'
import { drawOptions } from './draw.ts'
import type { Option } from './option.ts'

const NOW = Date.parse('2026-12-29T14:20:00-03:00')

function option(id: string, startsAt: string | null, endsAt: string | null = null): Option {
  return {
    id,
    city: { slug: 'campinas-sp', name: 'Campinas', state: 'SP' },
    source: 'sympla',
    title: id,
    url: null,
    location: null,
    startsAt: startsAt && `2026-12-29T${startsAt}:00-03:00`,
    endsAt: endsAt && `2026-12-29T${endsAt}:00-03:00`,
    image: null,
    price: { from: null },
  }
}

const idsOf = (options: Option[]) => options.map(({ id }) => id)

describe('drawOptions', () => {
  it('shows every option once before running out', () => {
    const options = Array.from({ length: 8 }, (_, index) => option(`${index}`, `${15 + index}:00`))
    const seen = new Set<string>()
    const sizes: number[] = []

    for (let round = 0; round < 4; round++) {
      const drawn = idsOf(drawOptions(options, seen, NOW))

      expect(drawn.some((id) => seen.has(id))).toBe(false)
      drawn.forEach((id) => seen.add(id))
      sizes.push(drawn.length)
    }

    expect(sizes).toEqual([3, 3, 2, 0])
    expect(seen.size).toBe(8)
  })

  it('leaves out what is over', () => {
    const options = [
      option('ended', '10:00', '14:00'),
      option('started, end unknown', '13:00'),
      option('ongoing', '10:00', '18:00'),
      option('time unknown', null),
    ]

    expect(idsOf(drawOptions(options, new Set(), NOW)).sort()).toEqual(['ongoing', 'time unknown'])
  })

  it('varies the start times whenever it can', () => {
    const options = [
      ...['a', 'b', 'c', 'd', 'e'].map((id) => option(id, '20:00')),
      option('early', '16:00'),
      option('late', '22:00'),
    ]

    for (let attempt = 0; attempt < 50; attempt++) {
      const drawn = drawOptions(options, new Set(), NOW)

      expect(new Set(drawn.map(({ startsAt }) => startsAt)).size).toBe(3)
    }
  })

  it('repeats a start time rather than showing fewer options', () => {
    const options = ['a', 'b', 'c'].map((id) => option(id, '20:00'))

    expect(drawOptions(options, new Set(), NOW)).toHaveLength(3)
  })
})
