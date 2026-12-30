import { devScenario } from '../data/devScenario.ts'
import type { Coordinates } from '../data/experiences.ts'

const POSITION_TIMEOUT = 10_000

export async function currentCoordinates(): Promise<Coordinates> {
  if (devScenario !== null) {
    return simulatedCoordinates()
  }

  const { coords } = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: POSITION_TIMEOUT,
      maximumAge: 10 * 60_000,
    })
  })

  return { latitude: coords.latitude, longitude: coords.longitude }
}

/** Whether the browser refuses without asking, so only its settings can change the answer. */
export async function isLocationBlocked() {
  if (devScenario === 'sem-permissao') {
    return true
  }

  try {
    return (await navigator.permissions.query({ name: 'geolocation' })).state === 'denied'
  } catch {
    // Some browsers cannot tell. The help for a blocked permission is the safe answer.
    return true
  }
}

function simulatedCoordinates(): Coordinates | Promise<Coordinates> {
  if (devScenario === 'localizando') {
    return new Promise(() => {})
  }

  if (devScenario === 'sem-permissao') {
    throw new Error('Simulated denial')
  }

  return devScenario === 'regiao'
    ? { latitude: -22.63, longitude: -47.06 }
    : { latitude: -22.91, longitude: -47.06 }
}
