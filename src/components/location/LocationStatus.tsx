import { useState } from 'react'
import type { LocationFailure, Place } from '../../hooks/useToday.ts'
import { ActionButton } from '../ui/Action.tsx'
import { PinIcon } from '../ui/icons.tsx'

const LABELS: Record<Place['origin'], string> = {
  located: 'Você está em',
  fallback: 'Sem sua localização, mostramos',
  chosen: 'Mostrando',
}

const HELP: Record<LocationFailure, string> = {
  blocked:
    'O navegador bloqueou sua localização. Para liberar, abra as configurações deste site, no ícone ao lado do endereço, permita a localização e tente de novo.',
  unavailable: 'Não conseguimos sua localização agora. Tente de novo e permita o acesso, se o navegador pedir.',
}

type LocationStatusProps = {
  /** `null` while the location is unknown. */
  place: Place | null
  onRelocate: () => Promise<LocationFailure | null>
}

export function LocationStatus({ place, onRelocate }: LocationStatusProps) {
  const [isLocating, setIsLocating] = useState(false)
  const [failure, setFailure] = useState<LocationFailure | null>(null)

  async function handleClick() {
    if (isLocating) {
      return
    }

    setIsLocating(true)
    setFailure(null)
    setFailure(await onRelocate())
    setIsLocating(false)
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-3">
        <PinIcon />
        <p>
          <span className="block">{place === null ? 'Só um instante' : LABELS[place.origin]}</span>
          <span className="block text-2xl/7.5 font-bold">
            {place === null ? 'Buscando sua localização…' : `${place.city.name}, ${place.city.state}`}
          </span>
        </p>
      </div>
      {place !== null && place.origin !== 'located' && (
        <div>
          <ActionButton variant="secondary" onClick={handleClick}>
            {isLocating ? 'Buscando sua localização…' : 'Usar minha localização'}
          </ActionButton>
          <p role="status" className="max-w-110 not-empty:mt-3">
            {failure !== null && HELP[failure]}
          </p>
        </div>
      )}
    </div>
  )
}
