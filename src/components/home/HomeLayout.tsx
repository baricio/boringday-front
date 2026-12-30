import type { ReactNode } from 'react'
import { Header } from '../layout/Header.tsx'

type HomeLayoutProps = {
  location: ReactNode
  /** A short remark about the options, such as how few there are. */
  notice?: string | null
  face: ReactNode
  caption: ReactNode
  pickers: ReactNode
  actions?: ReactNode
}

/** Where things go on the home, both while it loads and when the options are there. */
export function HomeLayout({ location, notice, face, caption, pickers, actions }: HomeLayoutProps) {
  return (
    <main className="home-page lg:justify-between lg:gap-4">
      <Header />
      <div className="mt-3 lg:mt-0 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div>
          <h1 className="font-display text-[clamp(2rem,10.25vw,2.5rem)]/[1.05] md:text-[3.5rem] lg:text-(length:--headline) lg:leading-[0.88]">
            Que tédio. <span className="lg:block">Bora sair?</span>
          </h1>
          <p className="mt-7 hidden max-w-110 text-2xl/7.5 font-bold lg:block">
            Três ideias ao acaso para hoje. Escolha uma para saber mais.
          </p>
          <div className="mt-3 lg:mt-7">{location}</div>
          {notice && <p className="mt-3 max-w-110">{notice}</p>}
        </div>
        <div className="lg:w-[calc(var(--face)+2.5rem)] lg:shrink-0">
          <div className="mx-[calc(50%-50vw)] overflow-x-clip pt-4.5 lg:mx-0 lg:overflow-visible lg:p-0">{face}</div>
          <div className="mt-3.5 lg:mt-5">{caption}</div>
        </div>
      </div>
      <div className="mt-4 lg:mt-0">{pickers}</div>
      <div className="mt-3 flex min-h-29 flex-col items-center gap-3 lg:mt-0 lg:min-h-27 lg:gap-1">{actions}</div>
    </main>
  )
}
