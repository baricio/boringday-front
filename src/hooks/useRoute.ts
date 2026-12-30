import { useCallback, useEffect, useRef, useState } from 'react'

export type Route = 'home' | 'agenda' | 'details'

const HASHES: Record<Route, string> = { home: '', agenda: '#agenda', details: '#detalhe' }

/** The screens as browser history entries, so that the back button closes them. */
export function useRoute() {
  const [route, setRoute] = useState<Route>(() => (readRoute() === 'agenda' ? 'agenda' : 'home'))
  const isLeaving = useRef(false)

  useEffect(() => {
    // A page loaded at the details has a new draw, so there is nothing to show there.
    if (readRoute() === 'details') {
      replaceWithHome()
    }

    const handlePopState = () => {
      isLeaving.current = false
      setRoute(readRoute())
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const open = useCallback((next: 'agenda' | 'details') => {
    if (readRoute() !== next) {
      history.pushState({ fromHome: true }, '', HASHES[next])
      setRoute(next)
    }
  }, [])

  const goHome = useCallback(() => {
    // Going back is asynchronous: a second click must not go back twice and leave the site.
    if (isLeaving.current || readRoute() === 'home') {
      return
    }

    if (history.state?.fromHome) {
      isLeaving.current = true
      history.back()
    } else {
      replaceWithHome()
      setRoute('home')
    }
  }, [])

  return { route, open, goHome }
}

function readRoute(): Route {
  if (location.hash === HASHES.agenda) {
    return 'agenda'
  }

  return location.hash === HASHES.details ? 'details' : 'home'
}

function replaceWithHome() {
  history.replaceState(null, '', location.pathname + location.search)
}
