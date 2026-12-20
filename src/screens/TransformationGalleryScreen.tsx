import { useMemo, useState } from 'react'
import { BeforeAfterSlider } from '../components/BeforeAfterSlider'
import { brands } from '../data/brands'
import { bookingActionUrl } from '../data/serviceDetails'
import { getService } from '../data/services'
import {
  TRANSFORMATION_DISCLAIMER,
  matchesTransformationFilter,
  transformationFilters,
  transformations,
} from '../data/transformations'
import { useConcierge } from '../context/ConciergeContext'
import type { TransformationItem } from '../types'

function TransformationActions({ item }: { item: TransformationItem }) {
  const { openService, toggleWishlist, wishlistIds, openQr } = useConcierge()
  const service = getService(item.relatedServiceId)
  if (!service) return null
  const saved = wishlistIds.includes(service.id)
  const actionUrl = bookingActionUrl(service)

  return (
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <button type="button" onClick={() => openService(service.id)} className="btn-book">
        Explore Service
      </button>
      <button type="button" onClick={() => toggleWishlist(service.id)} className="text-link">
        {saved ? 'Saved to Beauty Day' : 'Add to Beauty Day'}
      </button>
      <button
        type="button"
        onClick={() => openQr(`Book ${brands[service.brand].shortName}`, actionUrl)}
        className="text-link"
      >
        Book with Phorest
      </button>
    </div>
  )
}

function CombinedCard({
  item,
  onOpen,
}: {
  item: TransformationItem
  onOpen: () => void
}) {
  return (
    <article className="border-t border-blush pt-6">
      <button type="button" onClick={onOpen} className="block w-full bg-white">
        <img
          src={item.image}
          alt={item.title}
          className="mx-auto max-h-[520px] w-full object-contain"
        />
      </button>
      <p className="eyebrow mt-4">MOD Medspa · {item.category}</p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight">{item.title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.summary}</p>
      <p className="mt-2 font-nav text-[11px] uppercase tracking-[0.12em] text-taupe">
        Individual results vary.
      </p>
      <button type="button" onClick={onOpen} className="text-link mt-3">
        View full screen
      </button>
      <TransformationActions item={item} />
    </article>
  )
}

function PairCard({ item }: { item: TransformationItem }) {
  if (!item.beforeImage || !item.afterImage) return null
  return (
    <article className="border-t border-blush pt-6">
      <p className="eyebrow">Style Lounge Salon · {item.category}</p>
      <h3 className="mt-2 font-serif text-[1.7rem] leading-tight">{item.title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.summary}</p>
      <div className="mt-4">
        <BeforeAfterSlider
          beforeSrc={item.beforeImage}
          afterSrc={item.afterImage}
          title={item.title}
        />
      </div>
      <TransformationActions item={item} />
    </article>
  )
}

export function TransformationGalleryScreen() {
  const [filter, setFilter] = useState('all')
  const [lightboxId, setLightboxId] = useState<string | null>(null)

  const visible = useMemo(
    () => transformations.filter((item) => matchesTransformationFilter(item, filter)),
    [filter],
  )
  const lightbox = transformations.find((item) => item.id === lightboxId) ?? null

  return (
    <div className="fade-up mx-auto max-w-[1180px] px-5 py-10 md:px-8">
      <p className="eyebrow">Real guest transformations</p>
      <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        Transformation Gallery
      </h1>
      <p className="mt-4 max-w-3xl font-body leading-relaxed text-charcoal/85">
        {TRANSFORMATION_DISCLAIMER}
      </p>

      <div className="mt-8 flex gap-5 overflow-x-auto pb-2">
        {transformationFilters.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setFilter(pill.id)}
            className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
              filter === pill.id ? 'border-b border-charcoal' : 'text-taupe'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {visible.map((item) =>
          item.displayMode === 'combined' ? (
            <CombinedCard key={item.id} item={item} onOpen={() => setLightboxId(item.id)} />
          ) : (
            <PairCard key={item.id} item={item} />
          ),
        )}
      </div>

      <p className="mt-10 border-t border-blush pt-6 font-body text-sm text-charcoal/75">
        {TRANSFORMATION_DISCLAIMER}
      </p>

      {lightbox && lightbox.displayMode === 'combined' && lightbox.image && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-ivory p-4 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow">{lightbox.category}</p>
                <h2 className="mt-2 font-display text-3xl">{lightbox.title}</h2>
              </div>
              <button type="button" onClick={() => setLightboxId(null)} className="text-link">
                Close
              </button>
            </div>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="mx-auto mt-4 max-h-[62vh] w-full object-contain"
            />
            <p className="mt-4 font-body text-sm leading-relaxed text-charcoal/85">{lightbox.summary}</p>
            <p className="mt-2 font-nav text-[11px] uppercase tracking-[0.12em] text-taupe">
              Individual results vary.
            </p>
            <TransformationActions item={lightbox} />
          </div>
        </div>
      )}
    </div>
  )
}
