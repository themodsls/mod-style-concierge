import { useEffect } from 'react'
import { QuizNav } from '../components/QuizNav'
import { ReferralReminder } from '../components/ReferralReminder'
import { SpinWheel } from '../components/SpinWheel'
import { brands } from '../data/brands'
import { QUIZ_TITLE } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'
import { recommendGuide } from '../lib/recommend'
import { trackQuizComplete } from '../lib/tracker'

export function ResultsScreen() {
  const { quizAnswers, goTo, startQuiz, openFullServiceMenu, openService, openQr } = useConcierge()
  const matches = recommendGuide(quizAnswers)
  const pathLabel = quizAnswers.path === 'hair' ? 'Hair' : 'Skin'
  const isHair = quizAnswers.path === 'hair'

  useEffect(() => {
    const summary = recommendGuide(quizAnswers)
      .map((match) => match.plainName)
      .join('; ')
    const path = quizAnswers.path === 'hair' ? 'Hair' : 'Skin'
    trackQuizComplete(summary || `${path} recommendations`)
  }, [quizAnswers])

  return (
    <div className={`fade-up ${isHair ? 'bg-terrazzo' : 'bg-linen'}`}>
    <div className="mx-auto max-w-[820px] px-5 py-10 md:px-8 md:py-14">
      <QuizNav />
      <p className="eyebrow mt-8">
        {QUIZ_TITLE} · {pathLabel}
      </p>
      <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
        A simple place to begin — no crystal ball required
      </h1>
      <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
        These suggestions come only from the current menu. They are a starting point, not a medical
        assessment. A consultation is the best next step when you want advice for your own skin,
        hair, or goals.
      </p>
      <ReferralReminder />

      <div className="mt-10">
        {matches.map((match) => {
          const price = match.service.specialPrice ?? match.service.price
          const bookLabel =
            match.service.brand === 'mod' ? 'Book on Phorest' : 'Book The Style Lounge'
          const bookClass = match.service.brand === 'mod' ? 'btn-book' : 'btn-book-teal'
          return (
            <article key={match.service.id} className="border-t border-blush py-6">
              <p className="eyebrow">{brands[match.service.brand].shortName}</p>
              <h2 className="mt-2 font-display text-[1.7rem] font-bold leading-tight">{match.plainName}</h2>
              <p className="mt-1 font-body text-sm text-charcoal/70">{match.service.name}</p>
              <p className="mt-3 font-body text-base">{price}</p>
              <p className="mt-3 font-body text-base leading-relaxed text-charcoal/85">{match.why}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={match.service.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={bookClass}
                  data-track-detail={match.plainName}
                >
                  {bookLabel}
                </a>
                <button
                  type="button"
                  onClick={() => openService(match.service.id)}
                  className="text-link"
                >
                  Read about this service
                </button>
                <button
                  type="button"
                  onClick={() => openQr(`Book ${match.plainName}`, match.service.bookingUrl)}
                  className="text-link"
                >
                  Scan QR
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-10 space-y-10">
        <SpinWheel brand="style-lounge" />
        <SpinWheel brand="mod" />
      </div>

      <div className="mt-8 flex flex-wrap gap-5">
        <button type="button" onClick={() => startQuiz()} className="text-link">
          Start over
        </button>
        <button type="button" onClick={() => startQuiz()} className="text-link">
          Switch between Hair & Skin
        </button>
        <button type="button" onClick={() => goTo('all')} className="text-link">
          Browse all services
        </button>
        <button type="button" onClick={openFullServiceMenu} className="text-link">
          Our Full Service Menu
        </button>
        <button type="button" onClick={() => goTo('products')} className="text-link">
          Our Products
        </button>
      </div>
    </div>
    </div>
  )
}
