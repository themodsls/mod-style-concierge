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
import { getService } from '../data/services'
import { useConcierge } from '../context/ConciergeContext'

function CtaButton({ cta }: { cta: BeautyEditCta }) {
  const { openService, openBeautyDay, startQuiz } = useConcierge()

  if (cta.type === 'service') {
    return (
      <button
        type="button"
        onClick={() => openService(cta.serviceId)}
        className="tap border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
      >
        {cta.label}
      </button>
    )
  }

  if (cta.type === 'beauty-day') {
    return (
      <button
        type="button"
        onClick={openBeautyDay}
        className="tap border border-gold bg-ivory px-4 font-nav text-xs uppercase tracking-[0.14em]"
      >
        {cta.label}
      </button>
    )
  }

  if (cta.type === 'quiz') {
    return (
      <button
        type="button"
        onClick={startQuiz}
        className="tap border border-tan px-4 font-nav text-xs uppercase tracking-[0.14em]"
      >
        {cta.label}
      </button>
    )
  }

  return (
    <a
      href={cta.href}
      target="_blank"
      rel="noreferrer"
      className="tap inline-flex items-center border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
    >
      {cta.label}
    </a>
  )
}

export function BeautyEditScreen() {
  const { openService } = useConcierge()
  const [section, setSection] = useState<BeautyEditSectionId | 'all'>('all')

  const show = (id: BeautyEditSectionId) => section === 'all' || section === id

  return (
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6">
      <section className="border border-nude bg-ivory px-5 py-6 md:px-8">
        <p className="font-nav text-xs uppercase tracking-[0.22em] text-gold">{beautyEditHero.kicker}</p>
        <h1 className="mt-2 font-display text-4xl text-charcoal md:text-6xl">{beautyEditHero.title}</h1>
        <p className="mt-3 max-w-3xl font-serif text-2xl text-charcoal">{beautyEditHero.dek}</p>
      </section>

      <div className="sticky top-[108px] z-30 mt-4 flex gap-2 overflow-x-auto bg-cream/95 py-2">
        {beautyEditNav.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSection(item.id)}
            className={`tap shrink-0 border px-4 font-nav text-xs uppercase tracking-[0.12em] ${
              section === item.id
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-nude bg-white text-charcoal'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {show('trending') && (
        <section className="mt-6">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Guest favorites</p>
          <h2 className="font-display text-4xl text-charcoal">Trending Treatments</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {trendingTreatments.map((item) => (
              <article key={item.id} className="overflow-hidden border border-nude bg-white">
                <div className="photo-frame">
                  <img src={item.photo} alt={item.title} />
                </div>
                <div className="space-y-3 p-4">
                  <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-gold">
                    {item.brandLabel}
                  </p>
                  <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
                  <button
                    type="button"
                    onClick={() => openService(item.serviceId)}
                    className="tap border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
                  >
                    Explore Service
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('seasonal') && (
        <section className="mt-8">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">December 2026</p>
          <h2 className="font-display text-4xl text-charcoal">Seasonal Recommendations</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {seasonalFeatures.map((item) => (
              <article key={item.id} className="overflow-hidden border border-nude bg-white">
                {item.photo && (
                  <div className="photo-frame">
                    <img src={item.photo} alt={item.title} />
                  </div>
                )}
                <div className="space-y-3 p-4">
                  {item.price && <p className="font-nav text-lg text-gold">{item.price}</p>}
                  <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">{item.note}</p>
                  {item.serviceId && (
                    <button
                      type="button"
                      onClick={() => openService(item.serviceId!)}
                      className="tap border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
                    >
                      Explore Service
                    </button>
                  )}
                  {item.pairingServiceIds && (
                    <div className="flex flex-wrap gap-2">
                      {item.pairingServiceIds.map((serviceId) => {
                        const service = getService(serviceId)
                        if (!service) return null
                        return (
                          <button
                            key={serviceId}
                            type="button"
                            onClick={() => openService(serviceId)}
                            className="tap border border-tan px-3 font-nav text-xs uppercase tracking-[0.12em]"
                          >
                            Explore {service.name}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('new') && (
        <section className="mt-8">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Just spotlighted</p>
          <h2 className="font-display text-4xl text-charcoal">New Services</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {newServiceFeatures.map((item) => (
              <article key={item.id} className="overflow-hidden border border-nude bg-white">
                {item.photo ? (
                  <div className="photo-frame">
                    <img src={item.photo} alt={item.title} />
                  </div>
                ) : (
                  <div className="flex min-h-[180px] items-end bg-ivory px-5 py-6">
                    <h3 className="font-display text-4xl text-charcoal">{item.title}</h3>
                  </div>
                )}
                <div className="space-y-3 p-4">
                  <p className="font-nav text-lg text-gold">{item.price}</p>
                  {item.photo && <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>}
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openService(item.serviceId)}
                      className="tap border border-charcoal bg-charcoal px-4 font-nav text-xs uppercase tracking-[0.14em] text-cream"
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
                          className="tap border border-tan px-3 font-nav text-xs uppercase tracking-[0.12em]"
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
                        className="tap inline-flex items-center border border-sage px-3 font-nav text-xs uppercase tracking-[0.12em] text-teal"
                      >
                        Visit Weight Loss Site
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('products') && (
        <section className="mt-8">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Home-care notes</p>
          <h2 className="font-display text-4xl text-charcoal">Products We Love</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {productShowcases.map((item) => (
              <article key={item.id} className="overflow-hidden border border-nude bg-white">
                <div className="photo-frame">
                  <img src={item.photo} alt={item.title} />
                </div>
                <div className="space-y-3 p-4">
                  <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-gold">
                    {item.brandLabel}
                  </p>
                  <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">{item.hook}</p>
                </div>
              </article>
            ))}
          </div>
          {productCardSlots.length > 0 && (
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {productCardSlots.map((product) => (
                <article key={product.id} className="border border-nude bg-ivory p-4">
                  <h3 className="font-nav text-sm uppercase tracking-[0.1em]">{product.name}</h3>
                  <p className="font-body text-sm text-charcoal/75">{product.brand}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {show('team') && (
        <section className="mt-8">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">The people behind the glow</p>
          <h2 className="font-display text-4xl text-charcoal">Meet the Team</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {teamSpotlights.map((person) => (
              <article key={person.id} className="overflow-hidden border border-nude bg-white">
                <div className={`grid ${person.photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {person.photos.map((photo) => (
                    <div key={photo} className="photo-frame">
                      <img src={photo} alt={person.name} />
                    </div>
                  ))}
                </div>
                <div className="space-y-2 p-4">
                  <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-gold">
                    {person.role}
                  </p>
                  <h3 className="font-display text-3xl text-charcoal">{person.name}</h3>
                  <p className="font-body text-sm leading-relaxed text-charcoal/85">{person.hook}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {show('did-you-know') && (
        <section className="mt-8">
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Little luxuries of knowing</p>
          <h2 className="font-display text-4xl text-charcoal">Did You Know?</h2>
          <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
            {didYouKnowCards.map((card) => (
              <article
                key={card.id}
                className="flex min-h-[280px] w-[280px] shrink-0 snap-start flex-col border border-nude bg-white p-5 md:w-[320px]"
              >
                <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-gold">Did You Know?</p>
                <h3 className="mt-2 font-display text-3xl text-charcoal">{card.title}</h3>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-charcoal/85">{card.fact}</p>
                <div className="mt-4">
                  <CtaButton cta={card.cta} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
