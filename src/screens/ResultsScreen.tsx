import { ServiceCard } from '../components/ServiceCard'
import { SpinWheel } from '../components/SpinWheel'
import { useConcierge } from '../context/ConciergeContext'
import { recommendServices } from '../lib/recommend'

export function ResultsScreen() {
  const { quizAnswers, goTo, startQuiz, openBeautyDay } = useConcierge()
  const recommendations = recommendServices(quizAnswers)

  return (
    <div className="fade-up mx-auto max-w-[980px] px-5 py-10 md:px-8">
      <p className="eyebrow">Glow Finder results</p>
      <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        Your Empowering Beauty Plan
      </h1>
      <p className="mt-4 max-w-3xl font-body leading-relaxed text-charcoal/85">
        A personalized mix from The MOD Medspa and The Style Lounge Salon, based on the moments you
        chose. These are invitational ideas — a consultation is the best next step for anything
        personalized.
      </p>

      <div className="mt-8">
        {recommendations.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-10">
        <SpinWheel />
      </div>

      <div className="mt-8 flex flex-wrap gap-5">
        <button type="button" onClick={startQuiz} className="text-link">
          Retake Glow Finder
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
