import { useEffect, useRef, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useDraw, type DrawState } from '../../hooks/useDraw.ts'
import { useNow } from '../../hooks/useNow.ts'
import { useRoute } from '../../hooks/useRoute.ts'
import type { Place, Today } from '../../hooks/useToday.ts'
import { titleOf } from '../../lib/format.ts'
import { AgendaScreen } from '../agenda/AgendaScreen.tsx'
import { ExperienceDetails } from '../experience/ExperienceDetails.tsx'
import { ActionButton } from '../ui/Action.tsx'
import { HomeScreen } from './HomeScreen.tsx'
import { MessageScreen } from './MessageScreen.tsx'

type TodayScreensProps = {
  location: ReactNode
  place: Place
  today: Today
}

/** The draw, the details and the agenda. It keeps the draw while the person goes from one to the other. */
export function TodayScreens({ location, place, today }: TodayScreensProps) {
  const now = useNow()
  const draw = useDraw(today.options)
  const { route, open, goHome } = useRoute()
  const shuffleRef = useRef<HTMLButtonElement>(null)
  const agendaLinkRef = useRef<HTMLButtonElement>(null)
  const previousRoute = useRef(route)
  const { active } = draw

  useEffect(() => {
    if (route === 'agenda') {
      window.scrollTo(0, 0)
    } else if (previousRoute.current === 'agenda') {
      agendaLinkRef.current?.focus()
    }

    previousRoute.current = route
  }, [route])

  function restart() {
    // This button goes away, so focus moves to the one that draws again, once it is on the page.
    flushSync(draw.restart)
    shuffleRef.current?.focus()
  }

  if (route === 'agenda') {
    return <AgendaScreen place={place} today={today} now={now} onBack={goHome} />
  }

  if (active === undefined) {
    const where = today.isNearby ? `perto de ${place.city.name}` : `em ${place.city.name}`

    return (
      <MessageScreen
        location={location}
        mouth="closed"
        title="Você já viu tudo!"
        text={`Foram ${draw.seenCount} opções ${where}. Dê outra chance a elas ou volte amanhã.`}
      >
        <ActionButton onClick={restart}>Começar de novo</ActionButton>
        <ActionButton variant="secondary" onClick={() => open('agenda')}>
          Ver tudo de hoje
        </ActionButton>
      </MessageScreen>
    )
  }

  return (
    <>
      <HomeScreen
        location={location}
        place={place}
        today={today}
        draw={draw}
        active={active}
        now={now}
        isDetailsOpen={route === 'details'}
        shuffleRef={shuffleRef}
        agendaLinkRef={agendaLinkRef}
        onOpenDetails={() => open('details')}
        onOpenAgenda={() => open('agenda')}
      />
      {route === 'details' && (
        <ExperienceDetails
          option={active}
          index={draw.activeIndex}
          count={draw.current.length}
          now={now}
          onStep={draw.step}
          onClose={goHome}
        />
      )}
      <p role="status" className="sr-only">
        {announcementOf(draw)}
      </p>
    </>
  )
}

const NEW_OPTIONS = ['', 'Uma nova opção. ', 'Duas novas opções. ', 'Três novas opções. ']

function announcementOf({ active, activeIndex, current, round, hasMoved, isDrawing }: DrawState) {
  if (active === undefined || isDrawing) {
    return ''
  }

  const news = round > 0 && !hasMoved ? NEW_OPTIONS[current.length] : ''

  return `${news}Opção ${activeIndex + 1} de ${current.length}: ${titleOf(active)}`
}
