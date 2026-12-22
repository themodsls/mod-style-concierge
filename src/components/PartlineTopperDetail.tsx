import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { brands } from '../data/brands'
import {
  PARTLINE_TOPPER_AVAILABILITY,
  PARTLINE_TOPPER_BOOKING_LABEL,
  PARTLINE_TOPPER_BOOKING_URL,
  PARTLINE_TOPPER_CLOSING_BODY,
  PARTLINE_TOPPER_CLOSING_TITLE,
  PARTLINE_TOPPER_DETAILS,
  PARTLINE_TOPPER_DETAILS_HEADING,
  PARTLINE_TOPPER_EYEBROW,
  PARTLINE_TOPPER_INTRO,
  PARTLINE_TOPPER_SPOTLIGHT_LABEL,
  PARTLINE_TOPPER_SUBTITLE,
  PARTLINE_TOPPER_TITLE,
  partlineTopperPhotos,
} from '../data/partlineToppers'
import { BEFORE_AFTER_DISCLAIMER } from '../data/beforeAfter'

export function PartlineTopperDetail() {
  const { goBack, goTo, openQr, openFullServiceMenu } = useConcierge()
  const salon = brands['style-lounge']

  return (
    <div className="fade-up bg-terrazzo">
      <section className="border-b-4 border-walnut bg-walnut text-ivory">
        <div className="mx-auto max-w-[980px] px-5 py-8 md:px-8 md:py-12">
          <button type="button" onClick={goBack} className="text-link text-ivory">
            Back
          </button>
          <p className="mt-8 font-nav text-[11px] uppercase tracking-[0.2em] text-brass">
            {PARTLINE_TOPPER_SPOTLIGHT_LABEL}
          </p>
          <p className="mt-4 font-nav text-[11px] uppercase tracking-[0.18em] text-camel">
            {PARTLINE_TOPPER_EYEBROW}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
            {PARTLINE_TOPPER_TITLE}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg italic leading-relaxed text-ivory/90">
            {PARTLINE_TOPPER_SUBTITLE}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[980px] px-5 py-10 md:px-8">
        <div className="space-y-4">
          {PARTLINE_TOPPER_INTRO.map((paragraph) => (
            <p key={paragraph} className="max-w-3xl font-body text-base leading-relaxed text-slcharcoal/90">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={PARTLINE_TOPPER_BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-book-teal"
            data-track-detail="Hairlosophy YOU Partline Toppers"
          >
            {PARTLINE_TOPPER_BOOKING_LABEL}
          </a>
          <button
            type="button"
            onClick={() => openQr(PARTLINE_TOPPER_BOOKING_LABEL, PARTLINE_TOPPER_BOOKING_URL)}
            className="text-link"
          >
            Scan QR
          </button>
          <a href={`tel:${salon.phone.replace(/[^\d+]/g, '')}`} className="text-link">
            Call {salon.phone}
          </a>
        </div>
        <ReferralReminder />

        <section className="mt-12">
          <p className="eyebrow">Real client photographs</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold leading-tight">
            Before & After
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {partlineTopperPhotos.map((photo) => (
              <figure key={photo.id}>
                <span className="block aspect-square overflow-hidden border border-stone bg-ivory shadow-sm">
                  <img src={photo.image} alt={photo.title} className="h-full w-full object-cover" />
                </span>
                <figcaption className="mt-3 font-display text-[1.05rem] font-bold leading-snug">
                  {photo.title}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 font-body text-sm text-charcoal/60">{BEFORE_AFTER_DISCLAIMER}</p>
        </section>

        <section className="mt-12 border-t border-stone pt-8">
          <h2 className="font-nav text-[12px] uppercase tracking-[0.18em] text-sagedeep">
            {PARTLINE_TOPPER_DETAILS_HEADING}
          </h2>
          <ul className="mt-6 space-y-5">
            {PARTLINE_TOPPER_DETAILS.map((item) => (
              <li key={item.title} className="border-t border-stone/80 pt-4">
                <p className="font-display text-[1.2rem] font-bold leading-snug">{item.title}</p>
                <p className="mt-1 font-body text-base leading-relaxed text-slcharcoal/85">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 border-t-4 border-walnut bg-ivory px-5 py-10 text-center sm:px-10">
          <h2 className="font-display text-[1.7rem] font-bold leading-tight md:text-[2.15rem]">
            {PARTLINE_TOPPER_CLOSING_TITLE}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base italic leading-relaxed text-slcharcoal/85">
            {PARTLINE_TOPPER_CLOSING_BODY}
          </p>
          <p className="mt-4 font-body text-base text-slcharcoal">{PARTLINE_TOPPER_AVAILABILITY}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PARTLINE_TOPPER_BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-book-teal"
              data-track-detail="Hairlosophy YOU Partline Toppers consultation"
            >
              {PARTLINE_TOPPER_BOOKING_LABEL}
            </a>
            <button type="button" onClick={() => goTo('before-after')} className="text-link">
              View the gallery
            </button>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-stone pt-8">
          <button type="button" onClick={openFullServiceMenu} className="text-link">
            Our Full Service Menu
          </button>
          <button type="button" onClick={() => goTo('style-lounge')} className="text-link">
            Back to Style Lounge
          </button>
          <button type="button" onClick={() => goTo('welcome')} className="text-link">
            Empowering Beauty
          </button>
        </div>
      </div>
    </div>
  )
}
