import type { ReactNode } from 'react'

type HeaderProps = {
  children?: ReactNode
}

export function Header({ children }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4">
      <p className="font-display text-[1.75rem]/8 whitespace-nowrap">Sem Tédio</p>
      {children}
    </header>
  )
}
