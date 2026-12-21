import { useMemo, useState } from 'react'
import { bookingActionLabel, bookingActionUrl } from '../data/serviceDetails'
import {
  brands,
  modCategories,
  serviceMatchesCategory,
  styleLoungeCategories,
} from '../data/brands'
import { isListedOnline, services } from '../data/services'
import { ReferralReminder } from '../components/ReferralReminder'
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

function listedServices(brand: BrandId) {
  return services.filter((service) => service.brand === brand && isListedOnline(service))
}

function MenuServiceCard({ service }: { service: Service }) {
  const { openService } = useConcierge()
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)
  const bookClass = service.brand === 'mod' ? 'btn-book' : 'btn-book-teal'

  return (
    <article className="flex h-full flex-col border border-blush bg-ivory px-4 py-4">
      <button type="button" onClick={() => openService(service.id)} className="text-left">
        <h4 className="font-display text-[1.15rem] font-bold leading-snug md:text-[1.25rem]">
          {service.name}
        </h4>
      </button>
      <p className="mt-2 font-body text-base">
        {price}
        {service.specialPrice && (
          <span className="ml-2 text-sm text-charcoal/50 line-through">{service.price}</span>
        )}
      </p>
      {service.specialNote && (
        <p className="mt-1 font-body text-sm text-charcoal/70">{service.specialNote}</p>
      )}
      <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-charcoal/85">
        {service.description}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={actionUrl}
          target="_blank"
          rel="noreferrer"
          className={bookClass}
          data-track-detail={service.name}
        >
          {bookingActionLabel(service)}
        </a>
        <button type="button" onClick={() => openService(service.id)} className="text-link">
          Details
        </button>
      </div>
    </article>
  )
}

function CategoryJumpPills({
  brand,
  activeId,
  onJump,
}: {
  brand: BrandId
  activeId: string
  onJump: (categoryId: string) => void
}) {
  const chips = categoriesFor(brand).filter((category) =>
    listedServices(brand).some((service) => serviceMatchesCategory(service.category, category.id)),
  )

  return (
    <div
      className="mt-4 flex flex-wrap gap-2"
      aria-label={`${brands[brand].name} service types`}
    >
      {chips.map((chip) => {
        const selected = activeId === chip.id
        return (
          <button
            key={chip.id}
            type="button"
            onClick={() => onJump(chip.id)}
            className={`tap border px-3 py-2 font-nav text-[11px] uppercase tracking-[0.12em] ${
              selected
                ? 'border-charcoal bg-charcoal text-ivory'
                : 'border-blush bg-ivory text-charcoal'
            }`}
          >
            {chip.label}
          </button>
        )
      })}
    </div>
  )
}

function BrandMenu({
  brand,
  activeType,
  onTypeChange,
}: {
  brand: BrandId
  activeType: string
  onTypeChange: (categoryId: string) => void
}) {
  const grouped = useMemo(() => {
    const brandServices = listedServices(brand)
    return categoriesFor(brand)
      .map((category) => ({
        ...category,
        items: brandServices.filter((service) =>
          serviceMatchesCategory(service.category, category.id),
        ),
      }))
      .filter((category) => category.items.length > 0)
  }, [brand])

  const visibleGroups =
    activeType === 'all'
      ? grouped
      : grouped.filter((category) => category.id === activeType)

  const bookLabel =
    brand === 'mod' ? 'Book at The MOD Medspa' : 'Book at The Style Lounge Salon'
  const bookClass = brand === 'mod' ? 'btn-book' : 'btn-book-teal'
  const headingTone = brand === 'mod' ? 'border-brick bg-linen' : 'border-walnut bg-terrazzo'

  const jumpTo = (categoryId: string) => {
    onTypeChange(categoryId)
    window.requestAnimationFrame(() => {
      document.getElementById(`menu-${brand}-${categoryId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  return (
    <section className="mt-10 first:mt-0">
      <div className={`border-l-4 px-4 py-5 md:px-6 ${headingTone}`}>
        <p className="eyebrow">
          {brand === 'mod' ? 'Skin, laser, and wellness' : 'Hair, color, and texture'}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[1.7rem] font-bold leading-tight md:text-[2rem]">
            {brands[brand].name}
          </h2>
          <a
            href={brands[brand].bookingUrl}
            target="_blank"
            rel="noreferrer"
            className={bookClass}
            data-track-detail={bookLabel}
          >
            {bookLabel}
          </a>
        </div>
        <CategoryJumpPills brand={brand} activeId={activeType} onJump={jumpTo} />
        {activeType !== 'all' && (
          <button
            type="button"
            onClick={() => onTypeChange('all')}
            className="text-link mt-3"
          >
            Show all {brands[brand].shortName} types
          </button>
        )}
      </div>

      <div className="mt-6 space-y-6">
        {visibleGroups.map((category) => (
          <section
            key={category.id}
            id={`menu-${brand}-${category.id}`}
            className="scroll-mt-28 border border-blush bg-plaster px-4 py-5 md:px-6 md:py-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="font-display text-[1.45rem] font-bold leading-tight md:text-[1.7rem]">
                {category.label}
              </h3>
              <p className="font-nav text-[11px] uppercase tracking-[0.14em] text-taupe">
                {category.items.length} {category.items.length === 1 ? 'service' : 'services'}
              </p>
            </div>
            {brand === 'style-lounge' && category.id === 'extensions' && (
              <p className="mt-3 max-w-3xl font-body text-sm leading-relaxed text-charcoal/80">
                Book Extension Consultation or Hair Tinsel online. Full extension installs start with
                a consultation.
              </p>
            )}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {category.items.map((service) => (
                <MenuServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}

export function FullServiceMenuScreen() {
  const { goTo } = useConcierge()
  const [brandFilter, setBrandFilter] = useState<BrandId | 'all'>('all')
  const [typeFilters, setTypeFilters] = useState<Record<BrandId, string>>({
    mod: 'all',
    'style-lounge': 'all',
  })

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
            Browse every service across The MOD Medspa and The Style Lounge Salon by service type,
            then book straight from the menu. Hair, skin, or both — downtown Austin can hold the
            whole plot.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={brands.mod.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book"
              data-track-detail="Book The MOD Medspa"
            >
              Book The MOD Medspa
            </a>
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-on-dark"
              data-track-detail="Book The Style Lounge"
            >
              Book The Style Lounge
            </a>
            <button type="button" onClick={() => goTo('products')} className="text-link text-ivory">
              Our Products
            </button>
          </div>
          <ReferralReminder className="text-ivory/80" />
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
        <div
          className="flex flex-wrap gap-x-5 gap-y-1 border-b border-blush pb-3"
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
                onClick={() => {
                  setBrandFilter(tab.id)
                  setTypeFilters({ mod: 'all', 'style-lounge': 'all' })
                }}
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
            <BrandMenu
              key={brand}
              brand={brand}
              activeType={typeFilters[brand]}
              onTypeChange={(categoryId) =>
                setTypeFilters((current) => ({
                  ...current,
                  [brand]: current[brand] === categoryId ? 'all' : categoryId,
                }))
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}
