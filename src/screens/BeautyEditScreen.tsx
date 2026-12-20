import { useState } from 'react'
import {
  beautyEditHero,
  beautyEditNav,
  didYouKnowCards,
  newServiceFeatures,
  productCardSlots,
  productShowcases,
  seasonalFeatures,
  teamSpotlights,
  trendingTreatments,
  type BeautyEditCta,
  type BeautyEditSectionId,
} from '../data/beautyEdit'
import { ReferralReminder } from '../components/ReferralReminder'
import { getService } from '../data/services'
import { useConcierge } from '../context/ConciergeContext'

function CtaButton({ cta }: { cta: BeautyEditCta }) {
  const { openService, openFullServiceMenu, startQuiz } = useConcierge()

  if (cta.type === 'service') {
    return (
      <button type="button" onClick={() => openService(cta.serviceId)} className="btn-book">
        {cta.label}
      </button>
    )
  }

  if (cta.type === 'beauty-day') {
    return (
      <button type="button" onClick={openFullServiceMenu} className="text-link">
        {cta.label}
      </button>
    )
  }

  if (cta.type === 'quiz') {
    return (
      <button type="button" onClick={() => startQuiz()} className="text-link">
        {cta.label}
      </button>
    )
  }

  return (
    <a href={cta.href} target="_blank" rel="noreferrer" className="btn-book">
      {cta.label}
    </a>
  )
}

export function BeautyEditScreen() {
  const { openService, goTo } = useConcierge()
  const [section, setSection] = useState<BeautyEditSectionId | 'all'>('all')

  const show = (id: BeautyEditSectionId) => section === 'all' || section === id

  return (
    <div className="fade-up bg-plaster">
    <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
      <p className="eyebrow">{beautyEditHero.kicker}</p>
      <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        {beautyEditHero.title}
      </h1>
      <p className="mt-4 max-w-3xl font-body text-lg leading-relaxed text-charcoal/85">
        {beautyEditHero.dek}
      </p>
      <ReferralReminder />

      <div className="sticky top-[57px] z-30 mt-8 flex gap-5 overflow-x-auto bg-ivory/95 py-3">
        {beautyEditNav.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSection(item.id)}
            className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
              section === item.id ? 'border-b border-charcoal' : 'text-taupe'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {show('trending') && (
        <section className="mt-10">
          <p className="eyebrow">Guest favorites</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">Trending Treatments</h2>
          <div className="mt-6 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {trendingTreatments.map((item) => (
              <article key={item.id}>
                <div className="photo-frame">
                  <img src={item.photo} alt={item.title} />
                </div>
                <p className="eyebrow mt-4">{item.brandLabel}</p>
                <h3 className="mt-2 font-display text-[1.55rem] leading-tight">{item.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
                <button
                  type="button"
                  onClick={() => openService(item.serviceId)}
                  className="text-link mt-3"
                >
                  Explore Service
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('seasonal') && (
        <section className="mt-14">
          <p className="eyebrow">December 2026</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">Seasonal Recommendations</h2>
          <div className="mt-6">
            {seasonalFeatures.map((item) => (
              <article key={item.id} className="grid gap-5 border-t border-blush py-6 md:grid-cols-[220px_1fr]">
                {item.photo && (
                  <div className="photo-frame">
                    <img src={item.photo} alt={item.title} />
                  </div>
                )}
                <div>
                  {item.price && <p className="font-body text-base">{item.price}</p>}
                  <h3 className="mt-1 font-display text-[1.55rem] leading-tight">{item.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.note}</p>
                  <div className="mt-3 flex flex-wrap gap-4">
                    {item.serviceId && (
                      <>
                        <a
                          href={getService(item.serviceId)?.bookingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-book"
                          data-track-detail={item.title}
                        >
                          Book on Phorest
                        </a>
                        <button
                          type="button"
                          onClick={() => openService(item.serviceId!)}
                          className="text-link"
                        >
                          Explore Service
                        </button>
                      </>
                    )}
                    {item.pairingServiceIds?.map((serviceId) => {
                      const service = getService(serviceId)
                      if (!service) return null
                      return (
                        <button
                          key={serviceId}
                          type="button"
                          onClick={() => openService(serviceId)}
                          className="text-link"
                        >
                          Explore {service.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('new') && (
        <section className="mt-14">
          <p className="eyebrow">Just spotlighted</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">New Services</h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-2">
            {newServiceFeatures.map((item) => (
              <article key={item.id}>
                {item.photo ? (
                  <div className="photo-frame">
                    <img src={item.photo} alt={item.title} />
                  </div>
                ) : null}
                <p className="mt-4 font-body text-base">{item.price}</p>
                <h3 className="mt-1 font-display text-[1.55rem] leading-tight">{item.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
                <div className="mt-3 flex flex-wrap gap-4">
                  <a
                    href={getService(item.serviceId)?.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-book"
                    data-track-detail={item.title}
                  >
                    Book on Phorest
                  </a>
                  <button
                    type="button"
                    onClick={() => openService(item.serviceId)}
                    className="text-link"
                  >
                    Explore Service
                  </button>
                  {item.extraServiceIds?.map((serviceId) => {
                    const service = getService(serviceId)
                    if (!service) return null
                    return (
                      <button
                        key={serviceId}
                        type="button"
                        onClick={() => openService(serviceId)}
                        className="text-link"
                      >
                        {service.name}
                      </button>
                    )
                  })}
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Visit Weight Loss Site
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('products') && (
        <section className="mt-14">
          <p className="eyebrow">Home-care notes</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">Products We Love</h2>
          <button type="button" onClick={() => goTo('products')} className="text-link mt-3">
            See Our Products
          </button>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            {productShowcases.map((item) => (
              <article key={item.id}>
                <div className="photo-frame">
                  <img src={item.photo} alt={item.title} />
                </div>
                <p className="eyebrow mt-4">{item.brandLabel}</p>
                <h3 className="mt-2 font-display text-[1.55rem] leading-tight">{item.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
              </article>
            ))}
          </div>
          {productCardSlots.length > 0 && (
            <div className="mt-8">
              {productCardSlots.map((product) => (
                <article key={product.id} className="border-t border-blush py-4">
                  <h3 className="font-nav text-sm uppercase tracking-[0.1em]">{product.name}</h3>
                  <p className="font-body text-sm text-charcoal/75">{product.brand}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {show('team') && (
        <section className="mt-14">
          <p className="eyebrow">The people behind the glow</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">Meet the Team</h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-3">
            {teamSpotlights.map((person) => (
              <article key={person.id}>
                <div className={`grid ${person.photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {person.photos.map((photo) => (
                    <div key={photo} className="photo-frame">
                      <img src={photo} alt={person.name} />
                    </div>
                  ))}
                </div>
                <p className="eyebrow mt-4">{person.role}</p>
                <h3 className="mt-2 font-display text-[1.55rem] leading-tight">{person.name}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{person.hook}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('did-you-know') && (
        <section className="mt-14">
          <p className="eyebrow">Little luxuries of knowing</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">Did You Know?</h2>
          <div className="mt-6 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-3">
            {didYouKnowCards.map((card) => (
              <article
                key={card.id}
                className="flex min-h-[240px] w-[280px] shrink-0 snap-start flex-col border-t border-blush pt-4 md:w-[320px]"
              >
                <p className="eyebrow">Did You Know?</p>
                <h3 className="mt-2 font-display text-[1.55rem] leading-tight">{card.title}</h3>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-charcoal/85">
                  {card.fact}
                </p>
                <div className="mt-4">
                  <CtaButton cta={card.cta} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
    </div>
  )
}
