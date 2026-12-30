type WaitingCaptionProps = {
  text: string
}

export function WaitingCaption({ text }: WaitingCaptionProps) {
  return (
    <p className="flex min-h-28.5 items-center justify-center text-center font-display text-[2rem]/9 md:text-[2.5rem]/10.5 lg:min-h-13">
      {text}
    </p>
  )
}

export function PickerPlaceholders() {
  return (
    <div className="grid grid-cols-3 gap-3 lg:gap-6" aria-hidden="true">
      {['first', 'second', 'third'].map((name) => (
        <div key={name} className="h-25 rounded-lg bg-white/50 md:h-36 lg:h-26" />
      ))}
    </div>
  )
}
