import { useMemo, useState } from 'react'
import { ServiceCard } from '../components/ServiceCard'
import { StartGuideBand } from '../components/StartGuideBand'
import { useConcierge } from '../context/ConciergeContext'
import { brands, modCategories, styleLoungeCategories } from '../data/brands'
import { services } from '../data/services'
import { assetUrl } from '../lib/assets'
import type { BrandId } from '../types'

export function DirectoryScreen({
  brand,
}: {
  brand: BrandId | 'all'
}) {
  const { goTo, startQuiz, openQr } = useConcierge()
  const [category, setCategory] = useState('all')

  const pills =
    brand === 'mod'
      ? modCategories
      : brand === 'style-lounge'
        ? styleLoungeCategories
        : [
            { id: 'all', label: 'All services' },
            { id: 'mod', label: 'MOD Medspa' },
            { id: 'style-lounge', label: 'Style Lounge' },
          ]

  const visible = useMemo(() => {
    return services.filter((service) => {
      if (brand !== 'all' && service.brand !== brand) return false
      if (category === 'all') return true
      if (brand === 'all') return service.brand === category
      return service.category === category
    })
  }, [brand, category])

  const isMod = brand === 'mod'
  const isSalon = brand === 'style-lounge'

  return (
    <div className="fade-up">
      {isMod && (
        <section className="mx-auto grid max-w-[1180px] md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-14">
            <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-8 w-auto" />
            <p className="eyebrow mt-6">Modern medical aesthetics</p>
            <h1 className="mt-3 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
              The MOD Medspa
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-charcoal/85">
              Skin health, injectables, laser, and elevated self-care, explained in plain language.
              Our injectors, Brenda and Amanda, specialize in natural-looking results.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={brands.mod.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-book"
              >
                Book with The MOD Medspa
              </a>
              <button
                type="button"
                onClick={() => openQr('Book The MOD Medspa', brands.mod.bookingUrl)}
                className="text-link"
              >
                Scan QR
              </button>
            </div>
          </div>
          <div className="relative h-[360px] overflow-hidden md:h-[560px]">
            <img
              src={assetUrl('photos/team-duo.jpg')}
              alt="Two MOD Medspa providers together"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </section>
      )}

      {isSalon && (
        <section className="bg-butter">
          <div className="mx-auto grid max-w-[1180px] md:grid-cols-[1.1fr_0.9fr]">
            <div className="relative h-[380px] overflow-hidden md:h-[640px]">
              <img
                src={assetUrl('photos/sl-blonde-after.jpg')}
                alt="Dimensional blonde result from The Style Lounge Salon"
                className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-14">
              <img
                src={assetUrl('logos/style-lounge-logo-dark.svg')}
                alt="The Style Lounge Salon"
                className="h-14 w-auto"
              />
              <p className="eyebrow mt-6">Hair artistry</p>
              <h1 className="mt-3 font-serif text-[2.15rem] leading-[1.1] text-slcharcoal md:text-[3rem]">
                The Style Lounge Salon
              </h1>
              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-slcharcoal/85">
                Cuts, dimensional color, extensions, treatments, and bridal styling, with the same
                calm downtown welcome as the studio next door.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 pb-2">
                <a
                  href={brands['style-lounge'].bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-book"
                >
                  Book with The Style Lounge
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openQr('Book The Style Lounge Salon', brands['style-lounge'].bookingUrl)
                  }
                  className="text-link"
                >
                  Scan QR
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(isMod || isSalon) && <StartGuideBand tone={isSalon ? 'salon' : 'mod'} />}

      {brand === 'all' && (
        <section className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
          <p className="eyebrow">Both studios</p>
          <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
            All services
          </h1>
        </section>
      )}

      {isSalon && (
        <p className="mx-auto max-w-[1180px] px-5 pt-8 font-body text-sm leading-relaxed text-slcharcoal/80 md:px-8">
          Brides who book in-salon bridal services receive 15% off spa services at The MOD Medspa.
        </p>
      )}

      <div className="mx-auto max-w-[1180px] px-5 py-8 md:px-8">
        <div className="flex gap-5 overflow-x-auto pb-2">
          {pills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setCategory(pill.id)}
              className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
                category === pill.id ? 'border-b border-charcoal' : 'text-taupe'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div className="mt-2">
          {visible.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-blush pt-8">
          <button type="button" onClick={() => goTo('welcome')} className="text-link">
            Back to Empowering Beauty
          </button>
          {isMod && (
            <button type="button" onClick={() => goTo('style-lounge')} className="text-link">
              Visit The Style Lounge
            </button>
          )}
          {isSalon && (
            <button type="button" onClick={() => goTo('mod')} className="text-link">
              Visit The MOD Medspa
            </button>
          )}
          <button type="button" onClick={startQuiz} className="text-link">
            Not sure where to start?
          </button>
          <button type="button" onClick={() => goTo('all')} className="text-link">
            View all services
          </button>
        </div>
      </div>
    </div>
  )
}
