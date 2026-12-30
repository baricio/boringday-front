import type { ReactNode } from 'react'
import { ClosedMouth, Face, OpenMouth } from '../face/Face.tsx'
import { Header } from '../layout/Header.tsx'

type MessageScreenProps = {
  location: ReactNode
  mouth: 'open' | 'closed'
  title: string
  text: string
  /** The buttons. */
  children: ReactNode
}

/** Takes the place of the home when there are no options to show. */
export function MessageScreen({ location, mouth, title, text, children }: MessageScreenProps) {
  return (
    <main className="home-page">
      <Header />
      <div className="mt-5 grid gap-6 lg:my-auto lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div>{location}</div>
        <div className="pt-4.5 lg:row-span-2 lg:p-5">
          <Face hasTear={mouth === 'open'}>{mouth === 'open' ? <OpenMouth /> : <ClosedMouth />}</Face>
        </div>
        <div className="flex flex-col gap-4 lg:max-w-140">
          <h1 ref={focusOnMount} tabIndex={-1} className="font-display text-[2.5rem]/10.5 lg:text-[4.5rem]/18">
            {title}
          </h1>
          <p className="lg:text-xl/7.5">{text}</p>
          <div className="flex flex-col gap-4 lg:flex-row">{children}</div>
        </div>
      </div>
    </main>
  )
}

/** The button that led here is gone, so focus moves to the message. */
function focusOnMount(element: HTMLElement | null) {
  element?.focus({ preventScroll: true })
}
