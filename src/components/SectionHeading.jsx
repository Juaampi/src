export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'

  return (
    <div className={alignment}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand-green">
        <span className="h-2 w-2 rounded-full bg-brand-green shadow-[0_0_18px_rgba(79,209,143,0.9)]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-base leading-7 text-slate-300 md:text-lg">{description}</p>
    </div>
  )
}
