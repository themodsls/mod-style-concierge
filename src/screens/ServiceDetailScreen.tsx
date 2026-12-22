import { useState } from 'react'
import { brands } from '../data/brands'
import {
  bookingActionLabel,
  bookingActionUrl,
  getServiceDetail,
} from '../data/serviceDetails'
import { getService } from '../data/services'
import { PARTLINE_TOPPER_SERVICE_ID } from '../data/partlineToppers'
import { PartlineTopperDetail } from '../components/PartlineTopperDetail'
import { ReferralReminder } from '../components/ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'

export function ServiceDetailScreen() {
  const { serviceId, openService, openQr, openFullServiceMenu, goTo, goBack } = useConcierge()
  const service = serviceId ? getService(serviceId) : undefined
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  if (serviceId === PARTLINE_TOPPER_SERVICE_ID) {
    return <PartlineTopperDetail />
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-[1100px] px-5 py-10">
        <p className="font-body">This service could not be found.</p>
      </div>
    )
  }

  const detail = getServiceDetail(service)
  const brand = brands[service.brand]
  const price = service.specialPrice ?? service.price
  const actionUrl = bookingActionUrl(service)
  const related = detail.relatedIds
    .map((id) => getService(id))
    .filter((item) => Boolean(item))

  return (
    <div className={`fade-up ${service.brand === 'mod' ? 'bg-linen' : 'bg-terrazzo'}`}>
      {service.photo ? (
        service.brand === 'style-lounge' ? (
          <div className="bg-terrazzo">
            <img
              src={service.photo}
              alt={service.name}
              className="mx-auto max-h-[78vh] w-full object-contain"
            />
          </div>
        ) : (
          <img
            src={service.photo}
            alt={service.name}
            className="h-[42vh] w-full object-cover object-center md:h-[52vh]"
          />
        )
      ) : null}

      <div className="mx-auto max-w-[980px] px-5 py-10 md:px-8">
        <button type="button" onClick={goBack} className="text-link">
          Back
        </button>
        <p className="eyebrow mt-6">{brand.name}</p>
        <h1 className="brand-display mt-3 text-[2.15rem] leading-[1.1] md:text-[3rem]">{service.name}</h1>
        <p className="mt-3 font-body text-lg">
          {price}
          {service.specialPrice && (
            <span className="ml-2 text-base text-charcoal/50 line-through">{service.price}</span>
          )}
        </p>
        {service.specialNote && (
          <p className="mt-1 font-body text-sm text-charcoal/75">{service.specialNote}</p>
        )}
        <p className="mt-5 max-w-3xl font-body text-base leading-relaxed">{service.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={actionUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-book"
            data-track-detail={service.name}
          >
            {bookingActionLabel(service)}
          </a>
          <button
            type="button"
            onClick={() => openQr(bookingActionLabel(service), actionUrl)}
            className="text-link"
          >
            Scan QR
          </button>
        </div>
        <ReferralReminder />

        <section className="mt-12 border-t border-blush pt-8">
          <h2 className="brand-display text-[1.7rem]">What to Expect</h2>
          <p className="mt-3 font-body leading-relaxed text-charcoal/90">{detail.whatToExpect}</p>
        </section>

        <section className="mt-10 border-t border-blush pt-8">
          <h2 className="brand-display text-[1.7rem]">Benefits & General Information</h2>
          <ul className="mt-4 space-y-3">
            {detail.benefits.map((benefit) => (
              <li key={benefit} className="border-t border-blush/70 pt-3 font-body leading-relaxed">
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-blush pt-8">
          <h2 className="brand-display text-[1.7rem]">FAQs</h2>
          <div className="mt-4">
            {detail.faqs.map((faq, index) => {
              const open = openFaq === index
              return (
                <div key={faq.question} className="border-t border-blush">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="tap flex w-full items-center justify-between py-4 text-left font-nav text-sm uppercase tracking-[0.08em]"
                  >
                    <span>{faq.question}</span>
                    <span className="text-taupe">{open ? '–' : '+'}</span>
                  </button>
                  {open && (
                    <p className="pb-4 font-body text-sm leading-relaxed text-charcoal/85">{faq.answer}</p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="mt-10 border-t border-blush pt-8">
          <h2 className="brand-display text-[1.7rem]">Related Services</h2>
          <p className="mt-2 font-body text-sm text-charcoal/75">
            A natural pairing from both studios.
          </p>
          {service.category === 'bridal' && (
            <p className="mt-2 font-body text-sm">
              Brides who book in-salon bridal services receive 15% off spa services at The MOD Medspa.
            </p>
          )}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) =>
              item ? (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openService(item.id)}
                  className="text-left"
                >
                  {item.photo ? (
                    <div className="photo-frame">
                      <img
                        src={item.photo}
                        alt={item.name}
                        style={item.photoPosition ? { objectPosition: item.photoPosition } : undefined}
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[120px] items-end bg-ivory px-4 py-4">
                      <p className="brand-display text-xl">{item.name}</p>
                    </div>
                  )}
                  <p className="eyebrow mt-3">{brands[item.brand].shortName}</p>
                  <p className="mt-1 brand-display text-xl">{item.name}</p>
                  <p className="font-body text-sm">{item.specialPrice ?? item.price}</p>
                </button>
              ) : null,
            )}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-blush pt-8">
          <button type="button" onClick={openFullServiceMenu} className="text-link">
            Our Full Service Menu
          </button>
          <button type="button" onClick={() => goTo('products')} className="text-link">
            Our Products
          </button>
          <button type="button" onClick={() => goTo('beauty-edit')} className="text-link">
            The Beauty Edit
          </button>
          <button type="button" onClick={() => goTo(service.brand)} className="text-link">
            Back to {brand.shortName}
          </button>
          <button type="button" onClick={() => goTo('welcome')} className="text-link">
            Empowering Beauty
          </button>
        </div>
      </div>
    </div>
  )
}
