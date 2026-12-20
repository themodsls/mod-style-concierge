import { useMemo, useState } from 'react'
import { ServiceCard } from '../components/ServiceCard'
import { useConcierge } from '../context/ConciergeContext'
import { brands, modCategories, styleLoungeCategories } from '../data/brands'
import { services } from '../data/services'
import type { BrandId } from '../types'

export function DirectoryScreen({
  brand,
}: {
  brand: BrandId | 'all'
}) {
  const { goTo, openBeautyDay } = useConcierge()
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

  const title =
    brand === 'mod'
      ? 'Explore MOD Medspa'
      : brand === 'style-lounge'
        ? 'Explore Style Lounge'
        : 'All sister-studio services'

  return (
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Service directory</p>
          <h1 className="font-display text-4xl text-charcoal">{title}</h1>
          {brand === 'mod' && (
            <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
              Verified MOD menu for skin, injectables, laser, brows, waxing, wellness, and
              memberships. {brands.mod.phone}
            </p>
          )}
          {brand === 'style-lounge' && (
            <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
              Verified Style Lounge menu for cuts, color, extensions, toppers, treatments, bridal,
              and brows. {brands['style-lounge'].phone}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => goTo('all')}
            className="tap border border-tan px-4 font-nav text-xs uppercase tracking-[0.14em]"
          >
            View all services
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

      {brand === 'style-lounge' && (
        <div className="mt-4 border border-mint bg-mint/30 p-4">
          <p className="font-nav text-xs uppercase tracking-[0.16em] text-teal">Bridal perk</p>
          <p className="mt-1 font-body text-sm">
            Brides who book in-salon bridal services receive 15% off spa services at The MOD Medspa.
          </p>
        </div>
      )}

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {pills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setCategory(pill.id)}
            className={`tap shrink-0 border px-4 font-nav text-xs uppercase tracking-[0.12em] ${
              category === pill.id
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-nude bg-white text-charcoal'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((service) => (
          <ServiceCard key={service.id} service={service} showLearnMore />
        ))}
      </div>
    </div>
  )
}
