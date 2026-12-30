import { useState, type ReactNode } from 'react'

type ExperiencePhotoProps = {
  src: string | null
  /** Shown when there is no image, or when it does not load. */
  fallback?: ReactNode
  isLazy?: boolean
}

/** Fills its parent. It is decorative: the title of the event is always next to it. */
export function ExperiencePhoto({ src, fallback = null, isLazy = false }: ExperiencePhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (src === null || src === failedSrc) {
    return fallback
  }

  return (
    <img
      src={src}
      alt=""
      loading={isLazy ? 'lazy' : 'eager'}
      draggable={false}
      className="size-full object-cover"
      onError={() => setFailedSrc(src)}
    />
  )
}
