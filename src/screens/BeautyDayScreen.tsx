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
    <div className="mt-3 grid gap-2">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="tap flex items-center justify-center bg-charcoal px-3 font-nav text-xs uppercase tracking-[0.14em] text-cream"
      >
        {bookLabel}
      </a>
      <button
        type="button"
        onClick={() => openQr(bookLabel, url)}
        className="tap border border-sage font-nav text-xs uppercase tracking-[0.14em] text-teal"
      >
        Scan QR on Phone
      </button>
    </div>
  )
}

function PlannerCard({ service }: { service: Service }) {
  const { wishlistIds, toggleWishlist, openService } = useConcierge()
  const saved = wishlistIds.includes(service.id)

  return (
    <article className="flex gap-3 border border-nude bg-white p-2">
      <button type="button" onClick={() => openService(service.id)} className="shrink-0">
        {service.photo ? (
          <img src={service.photo} alt="" className="h-16 w-20 object-cover" />
        ) : (
          <div className="flex h-16 w-20 items-center justify-center bg-ivory font-serif text-lg">
            {service.name.slice(0, 1)}
          </div>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <button type="button" onClick={() => openService(service.id)} className="text-left">
          <p className="font-nav text-sm uppercase tracking-[0.08em]">{service.name}</p>
          <p className="font-body text-sm text-gold">{service.specialPrice ?? service.price}</p>
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(service.id)}
          className="tap mt-1 font-nav text-xs uppercase tracking-[0.12em] text-teal"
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
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6">
      <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Itinerary planner</p>
      <h1 className="mt-1 font-display text-4xl text-charcoal md:text-5xl">Build Your Beauty Day</h1>
      <p className="mt-3 max-w-3xl font-body text-charcoal/85">
        Add services from The MOD Medspa and The Style Lounge Salon, then book both stops from one
        place.
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="border border-nude bg-ivory p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-3xl">Your Beauty Day</h2>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="tap border border-charcoal px-3 font-nav text-xs uppercase tracking-[0.14em]"
              >
                Clear
              </button>
            )}
          </div>

          {selected.length === 0 ? (
            <p className="mt-4 font-body text-charcoal/80">
              Your Beauty Day is empty. Browse both studios and tap Add to begin.
            </p>
          ) : (
            <div className="mt-4 space-y-5">
              {(['mod', 'style-lounge'] as BrandId[]).map((brand) => {
                const list = selected.filter((service) => service.brand === brand)
                if (list.length === 0) return null
                return (
                  <div key={brand}>
                    <h3 className="font-nav text-sm uppercase tracking-[0.16em]">
                      {brands[brand].name}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {list.map((service) => (
                        <li key={service.id} className="flex gap-3 border border-nude bg-white p-2">
                          <button type="button" onClick={() => openService(service.id)}>
                            {service.photo ? (
                              <img
                                src={service.photo}
                                alt=""
                                className="h-16 w-20 object-cover"
                              />
                            ) : (
                              <div className="flex h-16 w-20 items-center justify-center bg-ivory font-serif">
                                {service.name.slice(0, 1)}
                              </div>
                            )}
                          </button>
                          <div className="min-w-0 flex-1">
                            <span
                              className={`px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em] ${
                                brand === 'mod' ? 'bg-nude' : 'bg-mint'
                              }`}
                            >
                              {brands[brand].shortName}
                            </span>
                            <button
                              type="button"
                              onClick={() => openService(service.id)}
                              className="mt-1 block text-left"
                            >
                              <p className="font-nav text-sm uppercase tracking-[0.08em]">
                                {service.name}
                              </p>
                              <p className="font-body text-sm text-gold">
                                {service.specialPrice ?? service.price}
                              </p>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(service.id)}
                              className="mt-1 font-nav text-xs uppercase tracking-[0.12em] text-teal"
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
            <div className="mt-5 border border-mint bg-mint/30 p-4">
              <p className="font-nav text-xs uppercase tracking-[0.16em] text-teal">
                Complete Your Experience Next Door
              </p>
              <p className="mt-1 font-body text-sm">
                You have services from one studio. Add a complementary visit next door.
              </p>
              <div className="mt-3 space-y-2">
                {suggestions.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 border border-mint bg-white p-2"
                  >
                    <button
                      type="button"
                      onClick={() => openService(service.id)}
                      className="text-left"
                    >
                      <p className="font-nav text-sm uppercase tracking-[0.08em]">{service.name}</p>
                      <p className="font-body text-xs text-gold">
                        {service.specialPrice ?? service.price}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(service.id)}
                      className="tap border border-charcoal px-3 font-nav text-xs uppercase tracking-[0.12em]"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="border border-nude bg-white p-4">
          <h2 className="font-display text-3xl">Browse both studios</h2>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'mod', label: 'MOD Medspa' },
              { id: 'style-lounge', label: 'Style Lounge' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setBrandFilter(pill.id as BrandId | 'all')}
                className={`tap shrink-0 border px-4 font-nav text-xs uppercase tracking-[0.12em] ${
                  brandFilter === pill.id
                    ? 'border-charcoal bg-charcoal text-cream'
                    : 'border-nude bg-ivory'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <div className="mt-3 grid max-h-[70vh] gap-2 overflow-y-auto pr-1 lg:grid-cols-2">
            {browse.map((service) => (
              <PlannerCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
