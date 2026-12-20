import { QUIZ_TITLE } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'
import { SkinHairQualifier } from './SkinHairQualifier'

export function StartGuideBand({ tone = 'shared' }: { tone?: 'shared' | 'mod' | 'salon' }) {
  const { startQuiz } = useConcierge()
  const background = tone === 'salon' ? 'bg-peach' : tone === 'mod' ? 'bg-white' : 'bg-white'

  return (
    <section className={`${background} border-y border-blush`}>
      <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-14">
        <p className="eyebrow">{QUIZ_TITLE}</p>
        <h2 className="mt-3 font-display text-[1.9rem] font-bold leading-tight md:text-[2.35rem]">
          {QUIZ_TITLE}
        </h2>
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
          Choose Skin or Hair, then answer a few short questions in everyday words. You will see
          real services from the menu, with a plain explanation of why each one fits.
        </p>
        <div className="mt-8">
          <SkinHairQualifier onChoose={(path) => startQuiz(path)} />
        </div>
      </div>
    </section>
  )
}
