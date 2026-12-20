import { brands } from '../data/brands'
import { bookingActionLabel, bookingActionUrl } from '../data/serviceDetails'
import { useConcierge } from '../context/ConciergeContext'
import type { Service } from '../types'

export function ServiceCard({
  service,
  showLearnMore = false,
}: {
  service: Service
  showLearnMore?: boolean
}) {
  const { toggleWishlist, wishlistIds, openService, openQr } = useConcierge()
  const saved = wishlistIds.includes(service.id)
  const brand = brands[service.brand]
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)

  return (
    <article className="flex h-full flex-col border border-nude/80 bg-white">
      <button type="button" onClick={() => openService(service.id)} className="text-left">
        {service.photo ? (
          <div className="photo-frame">
            <img src={service.photo} alt={service.name} />
          </div>
        ) : (
          <div className="flex min-h-[140px] items-end bg-ivory px-4 py-5">
            <p className="font-serif text-2xl leading-tight text-charcoal">{service.name}</p>
          </div>
        )}
      </button>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2 py-1 font-nav text-[10px] uppercase tracking-[0.16em] ${
              service.brand === 'mod' ? 'bg-nude text-charcoal' : 'bg-mint text-ink'
            }`}
          >
            {brand.shortName}
          </span>
          {service.specialPrice && (
            <span className="bg-gold px-2 py-1 font-nav text-[10px] uppercase tracking-[0.16em] text-cream">
              Dec Special
            </span>
          )}
        </div>
        <button type="button" onClick={() => openService(service.id)} className="text-left">
          <h3 className="font-nav text-lg uppercase tracking-[0.08em] text-charcoal">{service.name}</h3>
        </button>
        <p className="font-nav text-base text-gold">
          {price}
          {service.specialPrice && (
            <span className="ml-2 text-sm text-charcoal/50 line-through">{service.price}</span>
          )}
        </p>
        <p className="flex-1 font-body text-sm leading-relaxed text-charcoal/85">{service.description}</p>
        <div className="grid gap-2">
          {showLearnMore && (
            <button
              type="button"
              onClick={() => openService(service.id)}
              className="tap border border-tan font-nav text-xs uppercase tracking-[0.14em]"
            >
              Learn More
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleWishlist(service.id)}
            className="tap border border-charcoal font-nav text-xs uppercase tracking-[0.14em]"
          >
            {saved ? 'Saved to Beauty Day' : 'Add to My Beauty Day'}
          </button>
          <a
            href={actionUrl}
            target="_blank"
            rel="noreferrer"
            className="tap flex items-center justify-center bg-charcoal font-nav text-xs uppercase tracking-[0.14em] text-cream"
          >
            {bookingActionLabel(service)}
          </a>
          <button
            type="button"
            onClick={() => openQr(bookingActionLabel(service), actionUrl)}
            className="tap border border-sage font-nav text-xs uppercase tracking-[0.14em] text-teal"
          >
            Scan QR on Phone
          </button>
        </div>
      </div>
    </article>
  )
}
