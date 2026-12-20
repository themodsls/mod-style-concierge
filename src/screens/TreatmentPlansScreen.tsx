import { treatmentPlans } from '../data/treatmentPlans'
import { ReferralReminder } from '../components/ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'

export function TreatmentPlansScreen() {
  const { goBack, goHome } = useConcierge()

  return (
    <div className="fade-up">
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-6 md:px-8 md:py-6">
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={goBack} className="text-link text-ivory">
              Back
            </button>
            <button type="button" onClick={goHome} className="text-link text-ivory">
              Home
            </button>
          </div>
          <p className="mt-8 font-nav text-[11px] uppercase tracking-[0.2em] text-camel">
            The MOD Medspa
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[2.15rem] font-bold leading-[1.1] md:text-[2.5rem]">
            Treatment Plans
          </h1>
          <p className="mt-3 max-w-2xl font-display text-[1.2rem] font-semibold leading-snug text-brass md:text-[1.4rem]">
            A facial is a lovely afternoon. A plan is how the story continues.
          </p>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ivory/85">
            Three MOD treatment plans for guests who want a fuller skin journey. Each plan is a
            starting point.             A consultation is the place to confirm what fits.
          </p>
          <ReferralReminder className="text-ivory/80" />
        </div>
      </section>

      <section className="bg-plaster">
        <div className="mx-auto grid max-w-[1180px] gap-6 px-5 py-8 md:grid-cols-3 md:px-8 md:py-8">
          {treatmentPlans.map((plan) => (
            <article key={plan.id} className="flex flex-col bg-ivory shadow-sm">
              <div className={`px-5 py-4 ${plan.headerClass}`}>
                <span
                  className={`inline-flex min-h-9 min-w-9 items-center justify-center px-2 font-nav text-sm tracking-[0.16em] ${plan.badgeClass}`}
                >
                  {plan.badge}
                </span>
                <h2 className="mt-4 font-display text-[1.7rem] font-bold leading-tight">{plan.name}</h2>
                <p className="mt-2 font-display text-[1.15rem] font-semibold italic">{plan.tagline}</p>
                <p className="mt-4 font-display text-[2rem] font-bold leading-none">{plan.price}</p>
              </div>
              <div className="flex flex-1 flex-col px-5 py-4">
                {plan.bestFor && (
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">
                    <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-brick">
                      Best for:{' '}
                    </span>
                    {plan.bestFor}
                  </p>
                )}
                <ul className={`space-y-2 ${plan.bestFor ? 'mt-4' : ''}`}>
                  {plan.includes.map((item) => (
                    <li key={item} className="border-t border-stone pt-2 font-body text-sm leading-relaxed text-charcoal">
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-book mt-6"
                  data-track-detail={plan.name}
                >
                  Book a Consultation
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
