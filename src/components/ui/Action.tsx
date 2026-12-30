import type { ComponentProps, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

type ActionButtonProps = Omit<ComponentProps<'button'>, 'type'> & { variant?: Variant }

export function ActionButton({ variant = 'primary', className = '', ...props }: ActionButtonProps) {
  return <button type="button" className={`${classesOf(variant)} ${className}`} {...props} />
}

type EventLinkProps = {
  href: string
  className?: string
  /** Says which event it is to who cannot see it around the link. */
  label?: string
  children: ReactNode
}

/** Opens the page of the event on the site that sells it, in another tab. */
export function EventLink({ href, className = '', label, children }: EventLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${classesOf('primary')} ${className}`}
    >
      {children}
    </a>
  )
}

function classesOf(variant: Variant) {
  const colors =
    variant === 'primary'
      ? 'border-stone-950 bg-stone-950 text-white hover:border-stone-600 hover:bg-stone-600'
      : 'border-stone-950 bg-white hover:bg-stone-200'

  return `inline-flex min-h-13 items-center justify-center rounded-lg border-2 px-5 py-3 text-center font-semibold ${colors}`
}
