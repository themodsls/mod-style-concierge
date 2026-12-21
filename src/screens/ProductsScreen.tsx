import { brands } from '../data/brands'
import { medspaProductLines, salonProductLines, type ProductLine } from '../data/products'
import { ReferralReminder } from '../components/ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { assetUrl } from '../lib/assets'
import { PRODUCTS_TITLE } from '../lib/routes'

function ProductLineCard({ line }: { line: ProductLine }) {
  const isSalon = line.brand === 'style-lounge'

  return (
    <article className={`flex flex-col ${isSalon ? 'bg-ivory' : 'bg-plaster'}`}>
      <div className={`photo-frame ${isSalon ? '' : 'product-frame'}`}>
        <img
          src={line.photo}
          alt={line.photoAlt}
          className="product-photo"
          style={line.photoPosition ? { objectPosition: line.photoPosition } : undefined}
        />
      </div>
      <div className={`flex flex-1 flex-col border-t-4 px-5 py-6 ${isSalon ? 'border-walnut' : 'border-brick'}`}>
        <p className="eyebrow">{line.focus}</p>
        <h3 className="mt-2 font-display text-[1.7rem] font-bold leading-tight">{line.name}</h3>
        <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-charcoal/85">{line.description}</p>
      </div>
    </article>
  )
}

export function ProductsScreen() {
  const { goTo, openQr } = useConcierge()

  return (
    <div className="fade-up">
      <section className="border-b-4 border-brick bg-walnut text-ivory">
        <div className="mx-auto grid max-w-[1180px] md:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-14">
            <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-camel">
              {PRODUCTS_TITLE}
            </p>
            <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
              The Brands We Trust
            </h1>
            <p className="mt-4 max-w-xl font-display text-[1.25rem] font-semibold leading-snug text-brass md:text-[1.55rem]">
              Professional lines our team actually uses, not a mystery drugstore aisle.
            </p>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ivory/90">
              Both The Style Lounge Salon and The MOD Medspa use high-quality, professional-grade
              products — thoughtfully curated salon and medical-grade lines trusted by our team.
              Never drugstore filler, never shortcuts. If you are new to professional haircare or
              clinical skincare, that is a perfectly good place to start. Ask us, and we will help
              you build a routine that fits real life.
            </p>
          </div>
          <div className="relative min-h-[280px] overflow-hidden md:min-h-[420px]">
            <img
              src={assetUrl('photos/retail-lounge.jpg')}
              alt="Retail lounge shelves at 417 North Main Street"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="bg-terrazzo">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <img
            src={assetUrl('logos/style-lounge-logo-dark.svg')}
            alt="The Style Lounge Salon"
            className="h-12 w-auto"
          />
          <p className="eyebrow mt-6">Brands We Carry</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-tight text-slcharcoal md:text-[2.35rem]">
            The Style Lounge Salon
          </h2>
          <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-charcoal/85">
            Salon haircare should feel like the appointment followed you home. Our stylists work
            with professional lines they trust for scalp health, strength, shine, color, mineral
            makeup, and easihair pro extensions that still look intentional on day four.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {salonProductLines.map((line) => (
              <ProductLineCard key={line.id} line={line} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-teal"
              data-track-detail="Ask a stylist for a custom routine"
            >
              Ask a stylist for a custom routine
            </a>
            <button
              type="button"
              onClick={() =>
                openQr('Book The Style Lounge Salon', brands['style-lounge'].bookingUrl)
              }
              className="text-link"
            >
              Scan QR
            </button>
            <button type="button" onClick={() => goTo('style-lounge')} className="text-link">
              Explore Style Lounge services
            </button>
          </div>
          <ReferralReminder />
        </div>
      </section>

      <section className="bg-linen">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-8 w-auto" />
          <p className="eyebrow mt-6">The brands our providers trust</p>
          <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-tight md:text-[2.35rem]">
            The MOD Medspa
          </h2>
          <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-charcoal/85">
            Medical-grade skincare is not a louder bottle. It is a more considered one. Our
            providers use clinical lines they trust, then help you take the right pieces home —
            without inventing a 12-step personality overnight.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {medspaProductLines.map((line) => (
              <ProductLineCard key={line.id} line={line} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={brands.mod.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book"
              data-track-detail="Book a consultation"
            >
              Book a consultation
            </a>
            <button
              type="button"
              onClick={() => openQr('Book The MOD Medspa', brands.mod.bookingUrl)}
              className="text-link"
            >
              Scan QR
            </button>
            <button type="button" onClick={() => goTo('treatment-plans')} className="text-link">
              See MOD Treatment Plans
            </button>
            <button type="button" onClick={() => goTo('mod')} className="text-link">
              Explore MOD services
            </button>
          </div>
          <ReferralReminder />
        </div>
      </section>

      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-14">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-brass">Need a second opinion?</p>
          <h2 className="mt-3 max-w-3xl font-display text-[1.7rem] font-bold leading-tight md:text-[2.15rem]">
            Bring the questions. We will bring the brands we trust.
          </h2>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ivory/85">
            A stylist or provider can match a routine to your hair, skin, and calendar. No pop quiz,
            no pressure to buy the whole shelf.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button type="button" onClick={() => goTo('full-service-menu')} className="text-link text-ivory">
              Our Full Service Menu
            </button>
            <button type="button" onClick={() => goTo('welcome')} className="text-link text-ivory">
              Back to Empowering Beauty
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
