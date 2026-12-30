import { useLayoutEffect, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { atSource, formatPrice, titleOf, whenLabel, whenNote } from '../../lib/format.ts'
import type { Option } from '../../lib/option.ts'
import { LargeFace } from '../face/Face.tsx'
import { EventLink } from '../ui/Action.tsx'
import { ClockIcon, CloseIcon, MapPinIcon, NextIcon, PreviousIcon, TicketIcon } from '../ui/icons.tsx'
import { ExperiencePhoto } from './ExperiencePhoto.tsx'

type ExperienceDetailsProps = {
  option: Option
  index: number
  count: number
  now: number
  onStep: (delta: number) => void
  onClose: () => void
}

/** The details over the page on large screens, and on the whole screen on small ones. */
export function ExperienceDetails({ option, index, count, now, onStep, onClose }: ExperienceDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const title = titleOf(option)
  const position = `Opção ${index + 1} de ${count}`
  const when = whenLabel(option, now)
  const price = formatPrice(option)
  const source = atSource(option.source)

  // A layout effect, so that the dialog closes while it is still on the page: that is when the
  // browser gives focus back to the element that opened it.
  useLayoutEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()
    titleRef.current?.focus({ preventScroll: true })

    return () => dialog?.close()
  }, [])

  function handleKeyDown(event: KeyboardEvent) {
    const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key]

    if (delta !== undefined && count > 1 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault()
      onStep(delta)
    }
  }

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="details-title"
      className="m-0 size-full max-h-none max-w-none overflow-y-auto bg-white text-stone-950 backdrop:bg-stone-950/70 lg:m-auto lg:h-fit lg:max-h-[calc(100svh-2rem)] lg:w-[min(70rem,100vw-4rem)] lg:rounded-2xl lg:border-3 lg:border-stone-950"
      onKeyDown={handleKeyDown}
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[56fr_45fr] lg:grid-rows-[3rem_1fr_auto] lg:gap-x-10 lg:p-8">
        <div className="sticky top-0 z-1 flex h-18 items-center gap-2 bg-amber-300 pl-5 min-[360px]:gap-4 lg:static lg:col-start-1 lg:row-start-3 lg:mt-5 lg:h-12 lg:justify-center lg:bg-transparent lg:p-0">
          {count > 1 && (
            <>
              <RoundButton label="Opção anterior" onClick={() => onStep(-1)}>
                <PreviousIcon />
              </RoundButton>
              <p className="font-semibold whitespace-nowrap">{position}</p>
              <RoundButton label="Próxima opção" onClick={() => onStep(1)}>
                <NextIcon />
              </RoundButton>
            </>
          )}
          <p role="status" className="sr-only">
            {`${position}: ${title}`}
          </p>
        </div>
        <div className="sticky top-0 z-1 flex h-18 items-center bg-amber-300 px-5 lg:static lg:col-start-2 lg:row-start-1 lg:h-12 lg:justify-end lg:bg-transparent lg:p-0">
          <RoundButton label="Fechar" onClick={onClose}>
            <CloseIcon />
          </RoundButton>
        </div>
        <div className="col-span-2 flex aspect-[390/292] max-h-[60svh] w-full items-center justify-center overflow-hidden bg-amber-300 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-[4/3] lg:rounded-lg">
          <ExperiencePhoto src={option.image} fallback={<LargeFace />} />
        </div>
        <div className="col-span-2 flex flex-col gap-5 px-5 pt-6 pb-6 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:gap-6 lg:p-0 lg:pt-6">
          <h2
            ref={titleRef}
            id="details-title"
            tabIndex={-1}
            className="font-display text-[2.5rem]/10.5 wrap-break-word"
          >
            {title}
          </h2>
          <dl className="flex flex-col gap-5">
            {when !== null && (
              <Fact icon={<ClockIcon />} label="Quando" value={when} note={whenNote(option, now)} />
            )}
            {option.location !== null && <Fact icon={<MapPinIcon />} label="Onde" value={option.location} />}
            <Fact
              icon={<TicketIcon />}
              label="Quanto"
              value={price === null ? `Veja o preço ${source}` : `A partir de ${price}`}
            />
          </dl>
          {option.url !== null && (
            <div className="flex flex-col gap-2">
              <EventLink href={option.url}>{`Ver evento ${source}`}</EventLink>
              <p className="text-stone-600">{`Abre em outra aba. A compra é feita ${source}.`}</p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

type RoundButtonProps = {
  label: string
  onClick: () => void
  children: ReactNode
}

function RoundButton({ label, onClick, children }: RoundButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-stone-950 bg-white hover:bg-stone-200"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

type FactProps = {
  icon: ReactNode
  label: string
  value: string
  note?: string | null
}

function Fact({ icon, label, value, note }: FactProps) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-3">
      <dt className="contents">
        {icon}
        <span className="text-stone-600">{label}</span>
      </dt>
      <dd className="col-start-2 min-w-0 wrap-break-word">
        <span className="block text-lg/6 font-bold">{value}</span>
        {note}
      </dd>
    </div>
  )
}
