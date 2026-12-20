import { useState } from 'react'
import { brands } from '../data/brands'
import {
  bookingActionLabel,
  bookingActionUrl,
  getServiceDetail,
} from '../data/serviceDetails'
import { getService } from '../data/services'
import { hasTransformationsForService } from '../data/transformations'
import { useConcierge } from '../context/ConciergeContext'

export function ServiceDetailScreen() {
  const { serviceId, openService, toggleWishlist, wishlistIds, openQr, openBeautyDay, goTo } =
    useConcierge()
  const service = serviceId ? getService(serviceId) : undefined
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  if (!service) {
    return (
      <div className="mx-auto max-w-[1100px] px-4 py-8">
        <p className="font-body">This service could not be found.</p>
      </div>
    )
  }

  const detail = getServiceDetail(service)
  const brand = brands[service.brand]
  const saved = wishlistIds.includes(service.id)
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)
  const related = detail.relatedIds
    .map((id) => getService(id))
    .filter((item) => Boolean(item))

  return (
    <div className="fade-up mx-auto max-w-[1100px] px-4 py-5 md:px-6">
      {service.photo ? (
        <div className="h-[38vh] overflow-hidden border border-nude bg-ivory">
          <img src={service.photo} alt={service.name} className="h-full w-full object-cover object-center" />
        </div>
      ) : (
        <div className="flex min-h-[220px] items-end border border-nude bg-ivory px-6 py-8">
          <div>
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">{brand.name}</p>
            <h1 className="mt-2 font-display text-4xl text-charcoal md:text-5xl">{service.name}</h1>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span
          className={`px-2 py-1 font-nav text-[11px] uppercase tracking-[0.16em] ${
            service.brand === 'mod' ? 'bg-nude text-charcoal' : 'bg-mint text-ink'
          }`}
        >
          {brand.shortName}
        </span>
        {service.specialPrice && (
          <span className="bg-gold px-2 py-1 font-nav text-[11px] uppercase tracking-[0.16em] text-cream">
            December Special
          </span>
        )}
      </div>

      {service.photo && (
        <h1 className="mt-3 font-display text-4xl text-charcoal md:text-5xl">{service.name}</h1>
      )}
      <p className="mt-2 font-nav text-xl text-gold">
        {price}
        {service.specialPrice && (
          <span className="ml-2 text-base text-charcoal/50 line-through">{service.price}</span>
        )}
      </p>
      {service.specialNote && (
        <p className="mt-1 font-body text-sm text-charcoal/75">{service.specialNote}</p>
      )}
      <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-charcoal">
        {service.description}
      </p>

      <section className="mt-6 border border-nude bg-white p-5">
        <h2 className="font-display text-3xl text-charcoal">What to Expect</h2>
        <p className="mt-3 font-body leading-relaxed text-charcoal/90">{detail.whatToExpect}</p>
      </section>

      <section className="mt-4 border border-nude bg-ivory p-5">
        <h2 className="font-display text-3xl text-charcoal">Benefits & General Information</h2>
        <ul className="mt-3 space-y-2">
          {detail.benefits.map((benefit) => (
            <li key={benefit} className="font-body leading-relaxed text-charcoal/90">
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4">
        <h2 className="font-display text-3xl text-charcoal">FAQs</h2>
        <div className="mt-3 space-y-2">
          {detail.faqs.map((faq, index) => {
            const open = openFaq === index
            return (
              <div key={faq.question} className="border border-nude bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : index)}
                  className="tap flex w-full items-center justify-between px-4 py-3 text-left font-nav text-sm uppercase tracking-[0.08em]"
                >
                  <span>{faq.question}</span>
                  <span className="text-gold">{open ? '–' : '+'}</span>
                </button>
                {open && (
                  <p className="border-t border-nude px-4 py-3 font-body text-sm leading-relaxed text-charcoal/85">
                    {faq.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-display text-3xl text-charcoal">Related Services</h2>
        <p className="mt-2 font-body text-sm text-charcoal/75">
          Discover a natural pairing from both sister studios.
        </p>
        {service.category === 'bridal' && (
          <p className="mt-2 font-body text-sm text-teal">
            Brides who book in-salon bridal services receive 15% off spa services at The MOD Medspa.
          </p>
        )}
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {related.map((item) =>
            item ? (
              <button
                key={item.id}
                type="button"
                onClick={() => openService(item.id)}
                className="overflow-hidden border border-nude bg-white text-left"
              >
                {item.photo ? (
                  <div className="photo-frame">
                    <img src={item.photo} alt={item.name} />
                  </div>
                ) : (
                  <div className="flex min-h-[120px] items-end bg-ivory px-4 py-4">
                    <p className="font-serif text-xl">{item.name}</p>
                  </div>
                )}
                <div className="p-3">
                  <span
                    className={`px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em] ${
                      item.brand === 'mod' ? 'bg-nude' : 'bg-mint'
                    }`}
                  >
                    {brands[item.brand].shortName}
                  </span>
                  <p className="mt-2 font-nav text-sm uppercase tracking-[0.08em]">{item.name}</p>
                  <p className="font-body text-sm text-gold">{item.specialPrice ?? item.price}</p>
                </div>
              </button>
            ) : null,
          )}
        </div>
      </section>

      <section className="mt-6 grid gap-2 border border-nude bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <button
          type="button"
          onClick={openBeautyDay}
          className="tap border border-gold bg-ivory font-nav text-xs uppercase tracking-[0.14em]"
        >
          Build Your Beauty Day
        </button>
        {hasTransformationsForService(service.id, service.category) && (
          <button
            type="button"
            onClick={() => goTo('transformations')}
            className="tap border border-nude bg-white font-nav text-xs uppercase tracking-[0.14em] sm:col-span-2 lg:col-span-4"
          >
            See Real Results
          </button>
        )}
      </section>
    </div>
  )
}
