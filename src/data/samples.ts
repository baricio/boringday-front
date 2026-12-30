/*
 * SAMPLE DATA. None of these events exist. They have the shape of the API answers, their times are
 * generated around the current time, and every link goes to the Sympla home page on purpose.
 */
import { DAY, HOUR, MINUTE, startOfDay } from '../lib/brazilTime.ts'
import type { City, Coordinates, Experience } from './experiences.ts'
import baile from './sample-images/baile.jpg'
import banda from './sample-images/banda.jpg'
import bazar from './sample-images/bazar.jpg'
import cameras from './sample-images/cameras.jpg'
import fotografia from './sample-images/fotografia.jpg'
import piano from './sample-images/piano.jpg'
import videogame from './sample-images/videogame.jpg'

const SAMPLE_URL = 'https://www.sympla.com.br/'

const CAMPINAS = { slug: 'campinas-sp', name: 'Campinas', state: 'SP', latitude: -22.91, longitude: -47.06 }
const JAGUARIUNA = { slug: 'jaguariuna-sp', name: 'Jaguariúna', state: 'SP', latitude: -22.7, longitude: -46.99 }
const HOLAMBRA = { slug: 'holambra-sp', name: 'Holambra', state: 'SP', latitude: -22.63, longitude: -47.06 }
const SAO_PAULO = { slug: 'sao-paulo-sp', name: 'São Paulo', state: 'SP', latitude: -23.55, longitude: -46.63 }

export const SAMPLE_CITIES: (City & Coordinates)[] = [CAMPINAS, JAGUARIUNA, HOLAMBRA, SAO_PAULO]

/** Holambra has no events, so it always shows the ones nearby. */
export const SAMPLE_NEARBY: Record<string, City[]> = { [HOLAMBRA.slug]: [CAMPINAS, JAGUARIUNA] }

export function sampleExperiences(city: City, now: number): Experience[] {
  if (city.slug === HOLAMBRA.slug) {
    return []
  }

  const midnight = startOfDay(now)
  const lastMinute = midnight + DAY - MINUTE
  const minutesLeft = (lastMinute - now) / MINUTE
  const step = (minutesLeft > 360 ? 30 : minutesLeft > 120 ? 10 : 1) * MINUTE

  // Spreads the upcoming events over what is left of the day, so there are some even at 23h50.
  const upcoming = (fraction: number) =>
    Math.min(Math.ceil((now + (lastMinute - now) * fraction) / step) * step, lastMinute)

  const event = (
    title: string,
    image: string | null,
    startsAt: number,
    endsAt: number,
    price: number | null,
  ): Experience => ({
    source: 'sympla',
    title,
    url: SAMPLE_URL,
    location: `${city.name}, ${city.state}`,
    startsAt: toIso(startsAt),
    endsAt: toIso(endsAt),
    image,
    price: { from: price },
  })

  const exhibitionOpens = Math.max(midnight, floorTo(now - 4 * HOUR, HOUR))
  const exhibitionCloses = Math.min(lastMinute, floorTo(now + 4 * HOUR, HOUR))
  const photography = upcoming(0.066)
  const videogames = upcoming(0.17)
  const play = upcoming(0.48)
  const concert = upcoming(0.53)
  const band = upcoming(0.685)
  const party = upcoming(0.79)

  const experiences = [
    event('Oficina de fotografia de rua', fotografia, photography, photography + 2 * HOUR, 6000),
    event('Banda autoral no porão', banda, band, band + 2 * HOUR, 3000),
    event('ANTÍGONA: 1964', null, play - 5 * DAY, play + DAY, 2399),
    event('Campeonato de videogame retrô', videogame, videogames, videogames + 3 * HOUR, 1500),
    event(
      'Piano à luz de velas: Chiquinha Gonzaga, Ernesto Nazareth e uma roda de conversa depois do concerto',
      piano,
      concert,
      concert + 2 * HOUR,
      4500,
    ),
    event('Câmeras que atravessaram o século', cameras, exhibitionOpens - 28 * DAY, exhibitionCloses + 12 * DAY, 2000),
    event('Bazar de brechós e pequenos ateliês', bazar, floorTo(now - 4 * HOUR, HOUR), floorTo(now + 6 * HOUR, HOUR), null),
    event('Baile de verão com pista aberta até o amanhecer', baile, party, party + 7 * HOUR, 5000),
  ]

  return city.slug === JAGUARIUNA.slug ? experiences.slice(4, 5) : experiences
}

/** Events with the fields the API may leave `null`. */
export function sampleWithoutData(now: number): Experience[] {
  const inOneHour = new Date(now + HOUR).toISOString()
  const empty: Experience = {
    source: 'sympla',
    title: null,
    url: null,
    location: null,
    startsAt: null,
    endsAt: null,
    image: null,
    price: { from: null },
  }

  return [
    { ...empty, title: 'Evento sem imagem nem preço', url: SAMPLE_URL, startsAt: inOneHour },
    { ...empty, title: 'Evento com imagem quebrada', image: '/nao-existe.jpg', url: SAMPLE_URL, endsAt: inOneHour },
    empty,
  ]
}

function floorTo(time: number, unit: number) {
  return Math.floor(time / unit) * unit
}

function toIso(time: number) {
  return new Date(time).toISOString()
}
