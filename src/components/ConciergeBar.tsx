import { useConcierge } from '../context/ConciergeContext'
import { assetUrl } from '../lib/assets'

export function ConciergeBar() {
  const {
    screen,
    history,
    quizStep,
    wishlistIds,
    goHome,
    goBack,
    startQuiz,
    resetGuest,
    openBeautyDay,
    goTo,
  } = useConcierge()

  const canGoBack = screen !== 'welcome' && (history.length > 0 || (screen === 'quiz' && quizStep > 0))

  return (
    <header className="sticky top-0 z-40 border-b border-nude/70 bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-[1280px] px-3 py-2 md:px-5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goHome}
            className="tap flex min-w-0 items-center gap-2 text-left"
            aria-label="Empowering Beauty home"
          >
            <span className="font-display text-xl leading-none text-charcoal md:text-2xl">
              Empowering Beauty
            </span>
          </button>
          <div className="flex items-center gap-3">
            <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-5 w-auto md:h-6" />
            <img
              src={assetUrl('logos/style-lounge-logo-small.svg')}
              alt="The Style Lounge Salon"
              className="h-6 w-auto md:h-7"
            />
          </div>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          <button
            type="button"
            onClick={goHome}
            className="tap border border-charcoal bg-charcoal px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-cream"
          >
            Home
          </button>
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            className="tap border border-tan px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-charcoal disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={startQuiz}
            className="tap border border-gold bg-ivory px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-charcoal"
          >
            Glow Finder
          </button>
          <button
            type="button"
            onClick={() => goTo('beauty-edit')}
            className="tap border border-nude bg-white px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-charcoal"
          >
            The Beauty Edit
          </button>
          <button
            type="button"
            onClick={() => goTo('transformations')}
            className="tap border border-nude bg-white px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-charcoal"
          >
            Results
          </button>
          <button
            type="button"
            onClick={openBeautyDay}
            className="tap relative border border-sage bg-mint/40 px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-ink"
          >
            My Beauty Day
            {wishlistIds.length > 0 && (
              <span className="absolute -right-1 -top-2 flex h-6 min-w-6 items-center justify-center bg-teal px-1 font-nav text-[11px] text-white">
                {wishlistIds.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={resetGuest}
            className="tap border border-peach bg-peach/30 px-3 font-nav text-[11px] uppercase tracking-[0.12em] text-ink"
          >
            Reset for Next Guest
          </button>
        </div>
      </div>
    </header>
  )
}
