import type { ReactNode } from 'react'

type IconProps = {
  viewBox: string
  className: string
  strokeWidth?: number
  children: ReactNode
}

function LineIcon({ viewBox, className, strokeWidth = 2, children }: IconProps) {
  return (
    <svg
      viewBox={viewBox}
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 20 26" className="w-5 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M10 0C4.5 0 0 4.4 0 9.9 0 17 10 26 10 26s10-9 10-16.1C20 4.4 15.5 0 10 0Zm0 13.4a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z" />
    </svg>
  )
}

export function ShuffleIcon() {
  return (
    <LineIcon viewBox="-1.25 -1.25 22.5 22.5" className="size-5.5" strokeWidth={2.5}>
      <path d="M0 16h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6C11.5 4.6 12.8 4 14.1 4H20M16 0l4 4-4 4M0 4h1.9c1.5 0 2.9.9 3.6 2.2M20 16h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8M16 12l4 4-4 4" />
    </LineIcon>
  )
}

export function ClockIcon() {
  return (
    <LineIcon viewBox="-3 -3 24 24" className="size-6">
      <path d="M9 4v5l3.5 2M9 0a9 9 0 1 1 0 18A9 9 0 0 1 9 0Z" />
    </LineIcon>
  )
}

export function MapPinIcon() {
  return (
    <LineIcon viewBox="-4 -2.5 24 24" className="size-6">
      <path d="M8 0C3.5 0 0 3.4 0 7.7 0 13 8 19 8 19s8-6 8-11.3C16 3.4 12.5 0 8 0Zm0 4.7a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
    </LineIcon>
  )
}

export function TicketIcon() {
  return (
    <LineIcon viewBox="-3 -5.5 24 24" className="size-6">
      <path d="M11 3v7M0 0h18v4c-3 0-3 5 0 5v4H0V9c3 0 3-5 0-5V0Z" />
    </LineIcon>
  )
}

export function PreviousIcon() {
  return (
    <LineIcon viewBox="-8 -5 24 24" className="size-6" strokeWidth={3}>
      <path d="M8 0 0 7l8 7" />
    </LineIcon>
  )
}

export function NextIcon() {
  return (
    <LineIcon viewBox="-8 -5 24 24" className="size-6" strokeWidth={3}>
      <path d="m0 0 8 7-8 7" />
    </LineIcon>
  )
}

export function CloseIcon() {
  return (
    <LineIcon viewBox="-5 -5 24 24" className="size-6" strokeWidth={3}>
      <path d="m0 0 14 14M14 0 0 14" />
    </LineIcon>
  )
}
