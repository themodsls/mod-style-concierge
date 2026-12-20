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
    <div className="grid gap-2 sm:grid-cols-3">
      <button
        type="button"
        onClick={() => openService(service.id)}
        className="tap border border-charcoal bg-charcoal font-nav text-xs uppercase tracking-[0.14em] text-cream"
      >
        Explore Service
      </button>
      <button
        type="button"
        onClick={() => toggleWishlist(service.id)}
        className="tap border border-charcoal font-nav text-xs uppercase tracking-[0.14em]"
      >
        {saved ? 'Saved to Beauty Day' : 'Add to My Beauty Day'}
      </button>
      <button
        type="button"
        onClick={() => openQr(`Book ${brands[service.brand].shortName}`, actionUrl)}
        className="tap border border-sage font-nav text-xs uppercase tracking-[0.14em] text-teal"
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
    <article className="overflow-hidden border border-nude bg-white">
      <button type="button" onClick={onOpen} className="block w-full bg-ivory">
        <img
          src={item.image}
          alt={item.title}
          className="mx-auto max-h-[520px] w-full object-contain"
        />
      </button>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          <span className="bg-nude px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em]">
            MOD Medspa
          </span>
          <span className="bg-ivory px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em]">
            {item.category}
          </span>
        </div>
        <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>
        <p className="font-body text-sm leading-relaxed text-charcoal/85">{item.summary}</p>
        <p className="font-nav text-xs uppercase tracking-[0.12em] text-gold">Individual results vary.</p>
        <button
          type="button"
          onClick={onOpen}
          className="tap w-full border border-tan font-nav text-xs uppercase tracking-[0.14em]"
        >
          View full screen
        </button>
        <TransformationActions item={item} />
      </div>
    </article>
  )
}

function PairCard({ item }: { item: TransformationItem }) {
  if (!item.beforeImage || !item.afterImage) return null
  return (
    <article className="overflow-hidden border border-mint bg-white p-4">
      <div className="mb-3 flex flex-wrap gap-2">
        <span className="bg-mint px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em]">
          Style Lounge Salon
        </span>
        <span className="bg-ivory px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em]">
          {item.category}
        </span>
      </div>
      <h3 className="font-display text-3xl text-charcoal">{item.title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/85">{item.summary}</p>
      <div className="mt-4">
        <BeforeAfterSlider
          beforeSrc={item.beforeImage}
          afterSrc={item.afterImage}
          title={item.title}
        />
      </div>
      <div className="mt-4">
        <TransformationActions item={item} />
      </div>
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
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6">
      <section className="border border-nude bg-ivory px-5 py-6 md:px-8">
        <p className="font-nav text-xs uppercase tracking-[0.22em] text-gold">Real guest transformations</p>
        <h1 className="mt-2 font-display text-4xl text-charcoal md:text-6xl">Transformation Gallery</h1>
        <p className="mt-3 max-w-3xl font-body text-charcoal/85">{TRANSFORMATION_DISCLAIMER}</p>
      </section>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {transformationFilters.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setFilter(pill.id)}
            className={`tap shrink-0 border px-4 font-nav text-xs uppercase tracking-[0.12em] ${
              filter === pill.id
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-nude bg-white text-charcoal'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {visible.map((item) =>
          item.displayMode === 'combined' ? (
            <CombinedCard key={item.id} item={item} onOpen={() => setLightboxId(item.id)} />
          ) : (
            <PairCard key={item.id} item={item} />
          ),
        )}
      </div>

      <p className="mt-6 border border-nude bg-white p-4 font-body text-sm text-charcoal/75">
        {TRANSFORMATION_DISCLAIMER}
      </p>

      {lightbox && lightbox.displayMode === 'combined' && lightbox.image && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-cream p-4 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-nav text-xs uppercase tracking-[0.16em] text-gold">
                  {lightbox.category}
                </p>
                <h2 className="font-display text-3xl text-charcoal">{lightbox.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                className="tap border border-tan px-3 font-nav text-xs uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="mx-auto mt-4 max-h-[62vh] w-full object-contain"
            />
            <p className="mt-4 font-body text-sm leading-relaxed text-charcoal/85">{lightbox.summary}</p>
            <p className="mt-2 font-nav text-xs uppercase tracking-[0.12em] text-gold">
              Individual results vary.
            </p>
            <div className="mt-4">
              <TransformationActions item={lightbox} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
