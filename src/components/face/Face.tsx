import type { ReactNode } from 'react'

type FaceProps = {
  /** What fills the mouth area. */
  children: ReactNode
  hasTear?: boolean
}

/** The yawning face of the page. Its width comes from the `--face` variable. */
export function Face({ children, hasTear = true }: FaceProps) {
  return (
    <div className="relative mx-auto aspect-[520/434] w-(--face)">
      <div className="absolute inset-x-0 bottom-0 h-[83%]">{children}</div>
      <svg
        viewBox="0 0 520 434"
        className="pointer-events-none absolute inset-0 overflow-visible stroke-stone-950"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path strokeWidth="16" d="M57 0c25.6 61.3 102.4 61.3 128 0M335 0c25.6 61.3 102.4 61.3 128 0" />
        {hasTear && (
          <path
            className="fill-white"
            strokeWidth="5.6"
            d="M469.4 50s12.8 20.5 12.8 29.4a12.8 12.8 0 0 1-25.6 0c0-8.9 12.8-29.4 12.8-29.4Z"
          />
        )}
      </svg>
    </div>
  )
}

export function OpenMouth() {
  return <div className="size-full rounded-[50%] bg-stone-950" />
}

type ClosedMouthProps = {
  className?: string
}

export function ClosedMouth({ className = '' }: ClosedMouthProps) {
  return (
    <svg
      viewBox="0 0 520 360"
      className={`absolute inset-0 stroke-stone-950 ${className}`}
      fill="none"
      strokeWidth="16"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M182 144c46.8 15.6 109.2 15.6 156 0" />
    </svg>
  )
}

type SmallFaceProps = {
  className?: string
}

/** Takes the place of the image that an event does not have. */
export function SmallFace({ className = '' }: SmallFaceProps) {
  return (
    <svg viewBox="23.5 23.5 57 36" className={`stroke-stone-950 ${className}`} fill="none" aria-hidden="true">
      <path strokeWidth="3" strokeLinecap="round" d="M25 25c3.4 7 13.6 7 17 0M62 25c3.4 7 13.6 7 17 0" />
      <ellipse cx="52" cy="49.5" rx="12" ry="8.5" className="fill-stone-950 stroke-none" />
    </svg>
  )
}

export function LargeFace() {
  return (
    <svg viewBox="-6 -6 264 192" className="w-66 stroke-stone-950" fill="none" aria-hidden="true">
      <path strokeWidth="12" strokeLinecap="round" d="M0 0c19.2 46 76.8 46 96 0M156 0c19.2 46 76.8 46 96 0" />
      <ellipse cx="126" cy="125" rx="85" ry="55" className="fill-stone-950 stroke-none" />
    </svg>
  )
}
