import { useMemo, useState } from 'react'
import { bookingActionLabel, bookingActionUrl } from '../data/serviceDetails'
import { brands, modCategories, styleLoungeCategories } from '../data/brands'
import { services } from '../data/services'
import { useConcierge } from '../context/ConciergeContext'
import { FULL_SERVICE_MENU_TITLE } from '../lib/routes'
import type { BrandId, Service } from '../types'

const LOCATION_FILTERS: { id: BrandId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mod', label: 'The MOD Medspa' },
  { id: 'style-lounge', label: 'The Style Lounge Salon' },
]

const BRAND_ORDER: BrandId[] = ['mod', 'style-lounge']

function categoriesFor(brand: BrandId) {
  return (brand === 'mod' ? modCategories : styleLoungeCategories).filter(
    (category) => category.id !== 'all',
  )
}

function MenuServiceRow({ service }: { service: Service }) {
  const { openService } = useConcierge()
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)
  const bookClass = service.brand === 'mod' ? 'btn-book' : 'btn-book-teal'

  return (
    <article className="grid gap-3 border-t border-blush py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
      <div>
        <button type="button" onClick={() => openService(service.id)} className="text-left">
          <h4 className="font-display text-[1.2rem] font-bold leading-snug md:text-[1.35rem]">
            {service.name}
          </h4>
        </button>
        <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/85">
          {service.description}
        </p>
        {service.specialNote && (
          <p className="mt-1 font-body text-sm text-charcoal/70">{service.specialNote}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end md:gap-2">
        <p className="font-body text-base">
          {price}
          {service.specialPrice && (
            <span className="ml-2 text-sm text-charcoal/50 line-through">{service.price}</span>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={actionUrl} target="_blank" rel="noreferrer" className={bookClass}>
            {bookingActionLabel(service)}
          </a>
          <button type="button" onClick={() => openService(service.id)} className="text-link">
            Details
          </button>
        </div>
      </div>
    </article>
  )
}

function BrandMenu({ brand }: { brand: BrandId }) {
  const grouped = useMemo(() => {
    return categoriesFor(brand)
      .map((category) => ({
        ...category,
        items: services.filter(
          (service) => service.brand === brand && service.category === category.id,
        ),
      }))
      .filter((category) => category.items.length > 0)
  }, [brand])

  const bookLabel =
    brand === 'mod' ? 'Book at The MOD Medspa' : 'Book at The Style Lounge Salon'
  const bookClass = brand === 'mod' ? 'btn-book' : 'btn-book-teal'
  const headingTone = brand === 'mod' ? 'border-brick bg-linen' : 'border-walnut bg-terrazzo'

  return (
    <section className="mt-10 first:mt-0">
      <div className={`border-l-4 px-4 py-5 md:px-6 ${headingTone}`}>
        <p className="eyebrow">{brand === 'mod' ? 'Skin, laser, and wellness' : 'Hair, color, and events'}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[1.7rem] font-bold leading-tight md:text-[2rem]">
            {brands[brand].name}
          </h2>
          <a
            href={brands[brand].bookingUrl}
            target="_blank"
            rel="noreferrer"
            className={bookClass}
          >
            {bookLabel}
          </a>
        </div>
      </div>

      {grouped.map((category) => (
        <div key={category.id} className="mt-8">
          <h3 className="font-nav text-[12px] uppercase tracking-[0.16em] text-taupe">
            {category.label}
          </h3>
          <div className="mt-1">
            {category.items.map((service) => (
              <MenuServiceRow key={service.id} service={service} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export function FullServiceMenuScreen() {
  const { goTo } = useConcierge()
  const [brandFilter, setBrandFilter] = useState<BrandId | 'all'>('all')

  const visibleBrands = BRAND_ORDER.filter((brand) =>
    brandFilter === 'all' ? true : brand === brandFilter,
  )

  return (
    <div className="fade-up bg-stone">
      <section className="border-b-4 border-brick bg-walnut text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8 md:py-12">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-camel">
            The MOD Medspa · The Style Lounge Salon
          </p>
          <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
            {FULL_SERVICE_MENU_TITLE}
          </h1>
          <p className="mt-4 max-w-3xl font-display text-[1.2rem] font-semibold leading-snug text-brass md:text-[1.45rem]">
            Every chair, one list. No scavenger hunt required.
          </p>
          <p className="mt-4 max-w-3xl font-body leading-relaxed text-ivory/90">
            Browse every service across The MOD Medspa and The Style Lounge Salon in one clean
            list, then book straight from the menu. Hair, skin, or both — downtown Austin can
            hold the whole plot.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={brands.mod.bookingUrl} target="_blank" rel="noreferrer" className="btn-book">
              Book The MOD Medspa
            </a>
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-on-dark"
            >
              Book The Style Lounge
            </a>
            <button type="button" onClick={() => goTo('products')} className="text-link text-ivory">
              Our Products
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
        <div
          className="flex flex-wrap gap-x-5 gap-y-2 border-b border-blush pb-3"
          role="tablist"
          aria-label="Filter services by location"
        >
          {LOCATION_FILTERS.map((tab) => {
            const selected = brandFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setBrandFilter(tab.id)}
                className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
                  selected ? 'border-b-2 border-charcoal text-charcoal' : 'text-taupe'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="mt-8">
          {visibleBrands.map((brand) => (
            <BrandMenu key={brand} brand={brand} />
          ))}
        </div>
      </div>
    </div>
  )
}
