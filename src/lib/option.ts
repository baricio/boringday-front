import type { City, Experience } from '../data/experiences.ts'

/** An experience the person can pick today. */
export type Option = Experience & {
  /** Made up here, because the API has no identifier. Only stable while the page is open. */
  id: string
  /** The city it was found in, which may not be the one the person is in. */
  city: City
}

export function toOptions(experiences: Experience[], city: City): Option[] {
  return experiences.map((experience, index) => ({
    ...experience,
    url: webUrl(experience.url),
    image: imageUrl(experience.image),
    id: `${city.slug}-${index}`,
    city,
  }))
}

/** Drops links that are not web pages, such as "javascript:". */
function webUrl(value: string | null) {
  return value !== null && /^https?:\/\//i.test(value) ? value : null
}

function imageUrl(value: string | null) {
  return value === '' ? null : value
}
