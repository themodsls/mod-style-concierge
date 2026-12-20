import { useMemo, useState } from 'react'
import { brands } from '../data/brands'
import { getService, services } from '../data/services'
import { useConcierge } from '../context/ConciergeContext'
import type { BrandId, Service } from '../types'

const sisterSuggestions: Record<BrandId, string[]> = {
  mod: ['sl-blowout', 'sl-signature-cut', 'sl-brow-arching'],
  'style-lounge': ['mod-dermaplane', 'mod-geneo', 'mod-lash-lift'],
}

function BrandActions({ brand }: { brand: BrandId }) {
  const { openQr } = useConcierge()
  const url = brands[brand].bookingUrl
  const bookLabel =
    brand === 'mod' ? 'Book at The MOD Medspa' : 'Book at The Style Lounge Salon'

  return (
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <a href={url} target="_blank" rel="noreferrer" className="btn-book">
        {bookLabel}
      </a>
      <button type="button" onClick={() => openQr(bookLabel, url)} className="text-link">
        Scan QR
      </button>
    </div>
  )
}

function PlannerCard({ service }: { service: Service }) {
  const { wishlistIds, toggleWishlist, openService } = useConcierge()
  const saved = wishlistIds.includes(service.id)

  return (
    <article className="flex gap-3 border-t border-blush py-3">
      <button type="button" onClick={() => openService(service.id)} className="shrink-0">
        {service.photo ? (
          <img src={service.photo} alt="" className="h-16 w-20 object-cover" />
        ) : (
          <div className="flex h-16 w-20 items-center justify-center bg-white font-serif text-lg">
            {service.name.slice(0, 1)}
          </div>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <button type="button" onClick={() => openService(service.id)} className="text-left">
          <p className="font-nav text-sm uppercase tracking-[0.08em]">{service.name}</p>
          <p className="font-body text-sm">{service.specialPrice ?? service.price}</p>
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(service.id)}
          className="mt-1 font-nav text-[11px] uppercase tracking-[0.12em] text-taupe"
        >
          {saved ? 'Remove' : 'Add'}
        </button>
      </div>
    </article>
  )
}

export function BeautyDayScreen() {
  const { wishlistIds, toggleWishlist, openService, clearWishlist } = useConcierge()
  const [brandFilter, setBrandFilter] = useState<BrandId | 'all'>('all')

  const selected = wishlistIds
    .map((id) => getService(id))
    .filter((service): service is Service => Boolean(service))

  const selectedBrands = new Set(selected.map((service) => service.brand))
  const onlyBrand =
    selectedBrands.size === 1 ? ([...selectedBrands][0] as BrandId) : null

  const suggestions = useMemo(() => {
    if (!onlyBrand) return []
    const sister: BrandId = onlyBrand === 'mod' ? 'style-lounge' : 'mod'
    return sisterSuggestions[onlyBrand]
      .map((id) => getService(id))
      .filter((service): service is Service => Boolean(service) && service.brand === sister)
      .filter((service) => !wishlistIds.includes(service.id))
  }, [onlyBrand, wishlistIds])

  const browse = services.filter((service) =>
    brandFilter === 'all' ? true : service.brand === brandFilter,
  )

  return (
    <div className="fade-up bg-stone">
    <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
      <p className="eyebrow">Itinerary planner</p>
      <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        Build Your Beauty Day
      </h1>
      <p className="mt-4 max-w-3xl font-body leading-relaxed text-charcoal/85">
        Add services from The MOD Medspa and The Style Lounge Salon, then book both stops from one
        place.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[1.7rem]">Your Beauty Day</h2>
            {selected.length > 0 && (
              <button type="button" onClick={clearWishlist} className="text-link">
                Clear
              </button>
            )}
          </div>

          {selected.length === 0 ? (
            <p className="mt-4 font-body text-charcoal/80">
              Your Beauty Day is empty. Browse both studios and tap Add to begin.
            </p>
          ) : (
            <div className="mt-6 space-y-8">
              {(['mod', 'style-lounge'] as BrandId[]).map((brand) => {
                const list = selected.filter((service) => service.brand === brand)
                if (list.length === 0) return null
                return (
                  <div key={brand}>
                    <h3 className="font-nav text-sm uppercase tracking-[0.16em]">
                      {brands[brand].name}
                    </h3>
                    <ul className="mt-3">
                      {list.map((service) => (
                        <li key={service.id} className="flex gap-3 border-t border-blush py-3">
                          <button type="button" onClick={() => openService(service.id)}>
                            {service.photo ? (
                              <img
                                src={service.photo}
                                alt=""
                                className="h-16 w-20 object-cover"
                              />
                            ) : (
                              <div className="flex h-16 w-20 items-center justify-center bg-white font-serif">
                                {service.name.slice(0, 1)}
                              </div>
                            )}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className="eyebrow">{brands[brand].shortName}</p>
                            <button
                              type="button"
                              onClick={() => openService(service.id)}
                              className="mt-1 block text-left"
                            >
                              <p className="font-nav text-sm uppercase tracking-[0.08em]">
                                {service.name}
                              </p>
                              <p className="font-body text-sm">
                                {service.specialPrice ?? service.price}
                              </p>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(service.id)}
                              className="mt-1 font-nav text-[11px] uppercase tracking-[0.12em] text-taupe"
                            >
                              Remove
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <BrandActions brand={brand} />
                  </div>
                )
              })}
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="mt-8 border-t border-blush pt-6">
              <p className="eyebrow">Complete Your Experience Next Door</p>
              <p className="mt-2 font-body text-sm">
                You have services from one studio. Add a complementary visit next door.
              </p>
              <div className="mt-4">
                {suggestions.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 border-t border-blush py-3"
                  >
                    <button
                      type="button"
                      onClick={() => openService(service.id)}
                      className="text-left"
                    >
                      <p className="font-nav text-sm uppercase tracking-[0.08em]">{service.name}</p>
                      <p className="font-body text-xs">{service.specialPrice ?? service.price}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(service.id)}
                      className="text-link"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display text-[1.7rem]">Browse both studios</h2>
          <div className="mt-4 flex gap-5 overflow-x-auto pb-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'mod', label: 'MOD Medspa' },
              { id: 'style-lounge', label: 'Style Lounge' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setBrandFilter(pill.id as BrandId | 'all')}
                className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
                  brandFilter === pill.id ? 'border-b border-charcoal' : 'text-taupe'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <div className="mt-2 max-h-[70vh] overflow-y-auto pr-1">
            {browse.map((service) => (
              <PlannerCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </div>
    </div>
    </div>
  )
}
