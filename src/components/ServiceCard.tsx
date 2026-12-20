import { brands } from '../data/brands'
import { bookingActionLabel, bookingActionUrl } from '../data/serviceDetails'
import { useConcierge } from '../context/ConciergeContext'
import type { Service } from '../types'

export function ServiceCard({ service }: { service: Service; showLearnMore?: boolean }) {
  const { toggleWishlist, wishlistIds, openService, openQr } = useConcierge()
  const saved = wishlistIds.includes(service.id)
  const brand = brands[service.brand]
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)

  return (
    <article
      className={`grid gap-4 border-l-4 py-6 pl-4 md:gap-6 ${
        service.brand === 'mod' ? 'border-terracotta bg-blush/40' : 'border-teal bg-paleblue/50'
      } ${service.photo ? 'md:grid-cols-[180px_1fr]' : ''}`}
    >
      {service.photo && (
        <button type="button" onClick={() => openService(service.id)} className="text-left">
          <div className="photo-frame">
            <img src={service.photo} alt={service.name} />
          </div>
        </button>
      )}
      <div>
        <p className="eyebrow">{brand.shortName}</p>
        <button type="button" onClick={() => openService(service.id)} className="mt-1 text-left">
          <h3 className="brand-display text-[1.55rem] leading-tight">{service.name}</h3>
        </button>
        <p className="mt-2 font-body text-base">
          {price}
          {service.specialPrice && (
            <span className="ml-2 text-sm text-charcoal/50 line-through">{service.price}</span>
          )}
          {service.specialPrice && (
            <span className="ml-2 font-nav text-[11px] uppercase tracking-[0.14em] text-taupe">
              December special
            </span>
          )}
        </p>
        <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/85">
          {service.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={actionUrl} target="_blank" rel="noreferrer" className={service.brand === 'mod' ? 'btn-book' : 'btn-book-teal'}>
            {bookingActionLabel(service)}
          </a>
          <button type="button" onClick={() => openService(service.id)} className="text-link">
            View service
          </button>
          <button type="button" onClick={() => toggleWishlist(service.id)} className="text-link">
            {saved ? 'Saved to Beauty Day' : 'Add to Beauty Day'}
          </button>
          <button
            type="button"
            onClick={() => openQr(bookingActionLabel(service), actionUrl)}
            className="text-link"
          >
            Scan QR
          </button>
        </div>
      </div>
    </article>
  )
}
