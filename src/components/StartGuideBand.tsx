import { QUIZ_TITLE } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'
import { SkinHairQualifier } from './SkinHairQualifier'
import { TransformationCard } from './TransformationCard'

export function StartGuideBand({ tone = 'shared' }: { tone?: 'shared' | 'mod' | 'salon' }) {
  const { startQuiz, goTo } = useConcierge()
  const background = tone === 'salon' ? 'bg-terrazzo' : tone === 'mod' ? 'bg-linen' : 'bg-ivory'

  return (
    <section className={`${background} border-y border-blush`}>
      <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-14">
        <p className="eyebrow">{QUIZ_TITLE}</p>
        <h2 className="mt-3 font-display text-[1.9rem] font-bold leading-tight md:text-[2.35rem]">
          {QUIZ_TITLE}
        </h2>
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
          Are you looking for Skin or Hair today? Choose a path, then answer a few short questions
          in everyday words. The menu can wait while you decide.
        </p>
        <div className="mt-8">
          <SkinHairQualifier onChoose={(path) => startQuiz(path)} />
          <TransformationCard onOpen={() => goTo('treatment-plans')} />
        </div>
      </div>
    </section>
  )
}
