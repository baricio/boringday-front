import type { ReactNode } from 'react'
import { ClosedMouth, Face } from '../face/Face.tsx'
import { HomeLayout } from './HomeLayout.tsx'
import { PickerPlaceholders, WaitingCaption } from './HomePlaceholders.tsx'

type LoadingScreenProps = {
  location: ReactNode
}

export function LoadingScreen({ location }: LoadingScreenProps) {
  return (
    <HomeLayout
      location={location}
      face={
        <Face hasTear={false}>
          <ClosedMouth />
        </Face>
      }
      caption={<WaitingCaption text="Procurando o que tem hoje…" />}
      pickers={<PickerPlaceholders />}
    />
  )
}
