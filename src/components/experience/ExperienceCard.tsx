type ExperienceCardProps = {
  title: string
  imageUrl: string
  imageAlt: string
  href: string
}

export function ExperienceCard({ title, imageUrl, imageAlt, href }: ExperienceCardProps) {
  return (
    <article className="w-full flex flex-col items-center">
      <p className="text-center text-2xl py-7">{title}</p>
      <div className="w-full max-w-[800px] flex flex-col items-center">
        <img src={imageUrl} alt={imageAlt} />
        <a href={href} className="mt-4 px-4 py-2 bg-amber-900 text-white rounded">Quero ir</a>
      </div>
    </article>
  )
}
