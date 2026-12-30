import { devScenario } from './devScenario.ts'
import { SAMPLE_CITIES, SAMPLE_NEARBY, sampleExperiences, sampleWithoutData } from './samples.ts'

/** One item of `GET /api/experience`. Only `source` is always present. */
export type Experience = {
  source: string
  title: string | null
  url: string | null
  location: string | null
  startsAt: string | null
  endsAt: string | null
  image: string | null
  /** Lowest price in centavos. `null` means free or unknown. */
  price: { from: number | null }
}

export type City = {
  /** City slug the API expects, such as "sao-paulo-sp". */
  slug: string
  name: string
  state: string
}

export type Coordinates = { latitude: number; longitude: number }

export const SAO_PAULO: City = { slug: 'sao-paulo-sp', name: 'São Paulo', state: 'SP' }

/*
 * The three functions below are the only door to the data. They answer with SAMPLE data for now.
 * To use the real API, replace their bodies and delete samples.ts, sample-images/ and devScenario.ts.
 */

/**
 * SAMPLE. Real version: `GET /api/experience?city={slug}`, passing `signal` to fetch, treating 404
 * (unknown city) as an empty list and throwing on any other error status.
 */
export async function fetchTodayExperiences(city: City, signal: AbortSignal): Promise<Experience[]> {
  signal.throwIfAborted()

  switch (devScenario) {
    case 'carregando':
      return new Promise(() => {})
    case 'erro':
      throw new Error('Simulated failure')
    case 'vazio':
      return city.slug === SAO_PAULO.slug ? sampleExperiences(city, Date.now()) : []
    case 'poucos':
      return sampleExperiences(city, Date.now()).slice(3, 5)
    case 'sem-dados':
      return sampleWithoutData(Date.now())
    default:
      return sampleExperiences(city, Date.now())
  }
}

/**
 * SAMPLE. Picks the closest of a handful of cities, on the device, however far it is. The API has no
 * coordinates lookup yet; when it does, call it here. Do not send coordinates to third parties.
 */
export async function resolveCity({ latitude, longitude }: Coordinates): Promise<City> {
  const distance = (city: Coordinates) =>
    Math.hypot(city.latitude - latitude, city.longitude - longitude)

  return SAMPLE_CITIES.reduce((closest, city) => (distance(city) < distance(closest) ? city : closest))
}

/** SAMPLE. The API has no nearby cities lookup yet. */
export async function fetchNearbyCities(city: City): Promise<City[]> {
  return SAMPLE_NEARBY[city.slug] ?? []
}
