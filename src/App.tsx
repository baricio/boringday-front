import { LoadingScreen } from './components/home/LoadingScreen.tsx'
import { MessageScreen } from './components/home/MessageScreen.tsx'
import { TodayScreens } from './components/home/TodayScreens.tsx'
import { LocationStatus } from './components/location/LocationStatus.tsx'
import { ActionButton } from './components/ui/Action.tsx'
import { SAO_PAULO } from './data/experiences.ts'
import { useToday } from './hooks/useToday.ts'

function App() {
  const { place, result, relocate, showSaoPaulo, retry } = useToday()
  const location = <LocationStatus place={place} onRelocate={relocate} />

  if (place === null || result.status === 'loading') {
    return <LoadingScreen location={location} />
  }

  if (result.status === 'error') {
    return (
      <MessageScreen
        location={location}
        mouth="open"
        title="A agenda não carregou."
        text="Não conseguimos buscar os eventos de hoje. Tente de novo em alguns minutos."
      >
        <ActionButton onClick={retry}>Tentar de novo</ActionButton>
      </MessageScreen>
    )
  }

  if (result.today.options.length === 0) {
    const isSaoPaulo = place.city.slug === SAO_PAULO.slug

    return (
      <MessageScreen
        location={location}
        mouth="open"
        title="Hoje ninguém quis sair."
        text={`Não achamos nada em ${place.city.name} nem nas cidades vizinhas. ${
          isSaoPaulo ? 'Volte amanhã.' : 'Quer ver o que tem em São Paulo?'
        }`}
      >
        {!isSaoPaulo && <ActionButton onClick={showSaoPaulo}>Ver São Paulo</ActionButton>}
      </MessageScreen>
    )
  }

  return <TodayScreens location={location} place={place} today={result.today} />
}

export default App
