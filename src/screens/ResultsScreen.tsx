import { ServiceCard } from '../components/ServiceCard'
import { SpinWheel } from '../components/SpinWheel'
import { useConcierge } from '../context/ConciergeContext'
import { recommendServices } from '../lib/recommend'

export function ResultsScreen() {
  const { quizAnswers, goTo, startQuiz, openBeautyDay } = useConcierge()
  const recommendations = recommendServices(quizAnswers)

  return (
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6">
      <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Glow Finder results</p>
      <h1 className="mt-1 font-display text-4xl text-charcoal md:text-5xl">
        Your Empowering Beauty Plan
      </h1>
      <p className="mt-3 max-w-3xl font-body text-charcoal/85">
        A personalized mix from The MOD Medspa and The Style Lounge Salon, based on the moments you
        chose. These are invitational ideas — a consultation is the best next step for anything
        personalized.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {recommendations.map((service) => (
          <ServiceCard key={service.id} service={service} showLearnMore />
        ))}
      </div>

      <div className="mt-6">
        <SpinWheel />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={startQuiz}
          className="tap border border-tan px-4 font-nav text-xs uppercase tracking-[0.14em]"
        >
          Retake Glow Finder
        </button>
        <button
          type="button"
          onClick={() => goTo('all')}
          className="tap border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
        >
          Browse all services
        </button>
        <button
          type="button"
          onClick={openBeautyDay}
          className="tap border border-gold bg-ivory px-4 font-nav text-xs uppercase tracking-[0.14em]"
        >
          Build Your Beauty Day
        </button>
      </div>
    </div>
  )
}
