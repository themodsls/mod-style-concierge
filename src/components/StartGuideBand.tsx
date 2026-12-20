import { useConcierge } from '../context/ConciergeContext'

export function StartGuideBand({ tone = 'shared' }: { tone?: 'shared' | 'mod' | 'salon' }) {
  const { startQuiz } = useConcierge()
  const background = tone === 'salon' ? 'bg-peach' : tone === 'mod' ? 'bg-white' : 'bg-white'

  return (
    <section className={`${background} border-y border-blush`}>
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-8 md:py-14">
        <div className="max-w-2xl">
          <p className="eyebrow">Glow Finder</p>
          <h2 className="mt-3 font-display text-[1.9rem] leading-tight md:text-[2.35rem]">
            Not sure where to start?
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-charcoal/85">
            Choose what you would like help with, in everyday words. Two short questions lead to
            real services from the menu, with a plain explanation of why each one fits.
          </p>
        </div>
        <button type="button" onClick={startQuiz} className="btn-book shrink-0">
          Start the questionnaire
        </button>
      </div>
    </section>
  )
}
