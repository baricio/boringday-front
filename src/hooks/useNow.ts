import { useEffect, useState } from 'react'

const TICK = 20_000

/** The current time, updated often enough for "Começa em 40 minutos" to stay right. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), TICK)

    return () => clearInterval(timer)
  }, [])

  return now
}
