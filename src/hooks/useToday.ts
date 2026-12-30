import { useCallback, useEffect, useReducer } from 'react'
import { devScenario } from '../data/devScenario.ts'
import {
  fetchNearbyCities,
  fetchTodayExperiences,
  resolveCity,
  SAO_PAULO,
  type City,
} from '../data/experiences.ts'
import { currentCoordinates, isLocationBlocked } from '../lib/geolocation.ts'
import { toOptions, type Option } from '../lib/option.ts'
import { isFinished, todaySession } from '../lib/schedule.ts'

export type Place = {
  city: City
  /** `fallback`: the location is unknown. `chosen`: the person asked to see this city. */
  origin: 'located' | 'fallback' | 'chosen'
}

export type Today = {
  options: Option[]
  /** Whether the options come from the cities around, because the city itself has none. */
  isNearby: boolean
}

type Result = { status: 'loading' } | { status: 'error' } | { status: 'ready'; today: Today }

type State = {
  /** `null` while the location is unknown. */
  place: Place | null
  result: Result
  attempt: number
}

type Action =
  | { type: 'placed'; place: Place }
  | { type: 'retried' }
  | { type: 'loaded'; today: Today }
  | { type: 'failed' }

export type LocationFailure = 'blocked' | 'unavailable'

// The browser's own timeout only starts after the person answers the permission request.
const LOCATION_PATIENCE = devScenario === 'localizando' ? 3_600_000 : 10_000

/** Finds the city of the person and what can still be done there today. */
export function useToday() {
  const [{ place, result, attempt }, dispatch] = useReducer(reducer, {
    place: null,
    result: { status: 'loading' },
    attempt: 0,
  })

  useEffect(() => {
    let isCurrent = true
    const place = (next: Place) => isCurrent && dispatch({ type: 'placed', place: next })
    const fallBack = () => place({ city: SAO_PAULO, origin: 'fallback' })
    const timer = setTimeout(fallBack, LOCATION_PATIENCE)

    // A late permission still replaces the fallback, because the person has just asked for it.
    locateCity()
      .then((city) => place({ city, origin: 'located' }), fallBack)
      .finally(() => clearTimeout(timer))

    return () => {
      isCurrent = false
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (place === null) {
      return
    }

    const controller = new AbortController()

    loadToday(place.city, controller.signal).then(
      (today) => !controller.signal.aborted && dispatch({ type: 'loaded', today }),
      () => !controller.signal.aborted && dispatch({ type: 'failed' }),
    )

    return () => controller.abort()
  }, [place, attempt])

  const relocate = useCallback(async (): Promise<LocationFailure | null> => {
    try {
      dispatch({ type: 'placed', place: { city: await locateCity(), origin: 'located' } })

      return null
    } catch {
      return (await isLocationBlocked()) ? 'blocked' : 'unavailable'
    }
  }, [])

  const showSaoPaulo = useCallback(
    () => dispatch({ type: 'placed', place: { city: SAO_PAULO, origin: 'chosen' } }),
    [],
  )
  const retry = useCallback(() => dispatch({ type: 'retried' }), [])

  return { place, result, relocate, showSaoPaulo, retry }
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'placed':
      // The automatic answers must not undo what is already on the screen.
      if (state.place !== null && (action.place.origin === 'fallback' || isSamePlace(state.place, action.place))) {
        return state
      }

      return { ...state, place: action.place, result: { status: 'loading' } }
    case 'retried':
      return { ...state, attempt: state.attempt + 1, result: { status: 'loading' } }
    case 'loaded':
      return { ...state, result: { status: 'ready', today: action.today } }
    case 'failed':
      return { ...state, result: { status: 'error' } }
  }
}

function isSamePlace(a: Place, b: Place) {
  return a.city.slug === b.city.slug && a.origin === b.origin
}

async function locateCity() {
  return resolveCity(await currentCoordinates())
}

async function loadToday(city: City, signal: AbortSignal): Promise<Today> {
  const options = await loadOptions(city, signal)

  if (options.length > 0) {
    return { options, isNearby: false }
  }

  const cities = await fetchNearbyCities(city)
  const nearby = await Promise.all(cities.map((nearbyCity) => loadOptions(nearbyCity, signal)))

  return { options: nearby.flat(), isNearby: true }
}

async function loadOptions(city: City, signal: AbortSignal) {
  const now = Date.now()

  return toOptions(await fetchTodayExperiences(city, signal), city).filter(
    (option) => !isFinished(todaySession(option, now), now),
  )
}
