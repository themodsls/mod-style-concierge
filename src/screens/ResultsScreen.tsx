import { SpinWheel } from '../components/SpinWheel'
import { brands } from '../data/brands'
import { useConcierge } from '../context/ConciergeContext'
import { recommendGuide } from '../lib/recommend'

export function ResultsScreen() {
  const { quizAnswers, goTo, startQuiz, openBeautyDay, openService, openQr } = useConcierge()
  const matches = recommendGuide(quizAnswers)

  return (
    <div className="fade-up mx-auto max-w-[820px] px-5 py-10 md:px-8 md:py-14">
      <p className="eyebrow">Glow Finder · Step 3 of 3</p>
      <h1 className="mt-3 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        Here is a simple place to begin
      </h1>
      <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
        These suggestions come only from the current menu. They are a starting point, not a medical
        assessment. A consultation is the best next step when you want advice for your own skin,
        hair, or goals.
      </p>

      <div className="mt-10">
        {matches.map((match) => {
          const price = match.service.specialPrice ?? match.service.price
          return (
            <article key={match.service.id} className="border-t border-blush py-6">
              <p className="eyebrow">{brands[match.service.brand].shortName}</p>
              <h2 className="mt-2 font-display text-[1.7rem] leading-tight">{match.plainName}</h2>
              <p className="mt-1 font-body text-sm text-charcoal/70">{match.service.name}</p>
              <p className="mt-3 font-body text-base">{price}</p>
              <p className="mt-3 font-body text-base leading-relaxed text-charcoal/85">{match.why}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={match.service.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-book"
                >
                  Book on Phorest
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

      <div className="mt-10">
        <SpinWheel />
      </div>

      <div className="mt-8 flex flex-wrap gap-5">
        <button type="button" onClick={startQuiz} className="text-link">
          Start again
        </button>
        <button type="button" onClick={() => goTo('all')} className="text-link">
          Browse all services
        </button>
        <button type="button" onClick={openBeautyDay} className="text-link">
          Build Your Beauty Day
        </button>
      </div>
    </div>
  )
}
