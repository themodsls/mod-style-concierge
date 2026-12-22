import { useMemo, useState } from 'react'
import { ReferralReminder } from '../components/ReferralReminder'
import { ServiceCard } from '../components/ServiceCard'
import { CherryFinancingNote } from '../components/CherryFinancing'
import { PartlineTopperSpotlight } from '../components/PartlineTopperSpotlight'
import { StartGuideBand } from '../components/StartGuideBand'
import { useConcierge } from '../context/ConciergeContext'
import { brands, modCategories, serviceMatchesCategory, styleLoungeCategories } from '../data/brands'
import { services } from '../data/services'
import { assetUrl } from '../lib/assets'
import type { BrandId } from '../types'

export function DirectoryScreen({
  brand,
}: {
  brand: BrandId | 'all'
}) {
  const { goTo, startQuiz, openQr } = useConcierge()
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
      if (service.listedOnline === false) return false
      if (brand !== 'all' && service.brand !== brand) return false
      if (category === 'all') return true
      if (brand === 'all') return service.brand === category
      return serviceMatchesCategory(service.category, category)
    })
  }, [brand, category])

  const isMod = brand === 'mod'
  const isSalon = brand === 'style-lounge'

  return (
    <div className={`fade-up ${isMod ? 'bg-ivory' : isSalon ? 'bg-terrazzo' : 'bg-plaster'}`}>
      {isMod && (
        <section className="border-b-4 border-brick bg-linen">
        <div className="mx-auto grid max-w-[1180px] md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-14">
            <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-8 w-auto" />
            <p className="eyebrow mt-6">Modern medical aesthetics</p>
            <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
              The MOD Medspa
            </h1>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-charcoal/85">
              Skin health, injectables, laser, and elevated self-care, explained in plain language.
              Our injectors, Brenda and Amanda, specialize in natural-looking results. Curiosity is welcome.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={brands.mod.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-book"
                data-track-detail="Book with The MOD Medspa"
              >
                Book with The MOD Medspa
              </a>
              <button
                type="button"
                onClick={() => openQr('Book The MOD Medspa', brands.mod.bookingUrl)}
                className="text-link"
              >
                Scan QR
              </button>
            </div>
            <ReferralReminder />
          </div>
          <div className="relative h-[360px] overflow-hidden md:h-[560px]">
            <img
              src={assetUrl('photos/team-duo.jpg')}
              alt="Two MOD Medspa providers together"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
        </section>
      )}

      {isSalon && (
        <section className="border-b-4 border-walnut bg-terrazzo">
          <div className="mx-auto grid max-w-[1024px] md:grid-cols-[1.05fr_0.95fr]">
            <div className="flex items-center bg-ivory p-4 md:p-6">
              <img
                src={assetUrl('assets/style-lounge-hero-team.jpg')}
                alt="The Style Lounge Salon team in front of the arched styling stations"
                className="h-auto w-full"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-10 md:px-8 md:py-14">
              <img
                src={assetUrl('logos/style-lounge-logo-dark.svg')}
                alt="The Style Lounge Salon"
                className="h-14 w-auto"
              />
              <p className="eyebrow mt-6">Hair artistry</p>
              <h1 className="mt-3 font-display text-[2.15rem] font-bold leading-[1.1] text-slcharcoal md:text-[3rem]">
                The Style Lounge Salon
              </h1>
              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-slcharcoal/85">
                Cuts, dimensional color, extensions, treatments, and bridal styling, with the same
                calm downtown welcome as the studio next door. The chairs are vintage. The standards are not.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 pb-2">
                <a
                  href={brands['style-lounge'].bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-book"
                  data-track-detail="Book with The Style Lounge"
                >
                  Book with The Style Lounge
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
              </div>
              <ReferralReminder />
            </div>
          </div>
        </section>
      )}

      {isSalon && (
        <section className="border-b-4 border-walnut bg-ivory">
          <div className="mx-auto max-w-[1024px]">
            <PartlineTopperSpotlight />
          </div>
        </section>
      )}

      {isSalon && (
        <section className="bg-stone">
        <div className="mx-auto max-w-[1024px] px-5 py-12 md:px-8 md:py-16">
          <p className="eyebrow">Inside the salon</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold text-slcharcoal md:text-[2rem]">
            The rooms, the chairs, and the team
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <img
              src={assetUrl('assets/style-lounge-reception-desk-team.jpg')}
              alt="Three Style Lounge team members behind the walnut reception desk"
              className="mx-auto h-auto w-full max-w-[420px]"
            />
            <div>
              <img
                src={assetUrl('assets/style-lounge-arched-mirror.jpg')}
                alt="Stylist foiling a guest in a Style Lounge cape, reflected in an arched salon mirror"
                className="h-auto w-full"
              />
              <p className="mt-4 font-body text-base leading-relaxed text-slcharcoal/85">
                The reception desk, brick ceiling, and staircase are part of the same downtown
                salon guests walk into for cuts, color, and event hair.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <img
              src={assetUrl('assets/style-lounge-stylist-cape.jpg')}
              alt="Stylist combing a guest wearing a Style Lounge Salon cape"
              className="h-auto w-full"
            />
            <img
              src={assetUrl('assets/style-lounge-interior-chairs.jpg')}
              alt="Style Lounge Salon interior with matte black chairs, walnut stations, and arched mirrors"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <img
              src={assetUrl('assets/style-lounge-lanza-color-bar.jpg')}
              alt="Stylist at the walnut color bar with L'ANZA color"
              className="mx-auto h-auto w-full max-w-[380px]"
            />
            <figure>
              <img
                src={assetUrl('assets/style-lounge-duo-portrait.jpg')}
                alt="Two women from The Style Lounge Salon beside the white breeze-block screen"
                className="h-auto w-full"
              />
              <figcaption className="mt-3 font-body text-sm text-slcharcoal/75">
                Two members of The Style Lounge Salon team.
              </figcaption>
            </figure>
          </div>
        </div>
        </section>
      )}

      {(isMod || isSalon) && <StartGuideBand tone={isSalon ? 'salon' : 'mod'} />}
      {isMod && <CherryFinancingNote brand="mod" />}
      {isSalon && <CherryFinancingNote brand="style-lounge" />}

      {brand === 'all' && (
        <section className="bg-plaster">
        <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
          <p className="eyebrow">Both studios</p>
          <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
            Our Full Service Menu
          </h1>
          <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
            Both studios, one downtown address, and a menu you can actually browse without a treasure map.
          </p>
        </div>
        </section>
      )}

      {isSalon && (
        <p className="mx-auto max-w-[1180px] px-5 pt-8 font-body text-sm leading-relaxed text-slcharcoal/80 md:px-8">
          Brides who book in-salon bridal services receive 15% off spa services at The MOD Medspa.
        </p>
      )}

      <div className={`mx-auto max-w-[1180px] px-5 py-8 md:px-8 ${isMod ? 'bg-ivory' : isSalon ? 'bg-terrazzo' : ''}`}>
        <ReferralReminder className="mb-4" />
        <div className="flex gap-5 overflow-x-auto pb-2">
          {pills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setCategory(pill.id)}
              className={`tap shrink-0 font-nav text-[11px] uppercase tracking-[0.14em] ${
                category === pill.id ? 'border-b border-charcoal' : 'text-taupe'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {isSalon && (category === 'all' || category === 'extensions') && (
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slcharcoal/80">
            Extension Consultation & Hair Tinsel can be booked online. Full extension installs start
            with a consultation.
          </p>
        )}

        <div className="mt-2">
          {visible.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-5 border-t border-blush pt-8">
          <button type="button" onClick={() => goTo('welcome')} className="text-link">
            Back to Empowering Beauty
          </button>
          {isMod && (
            <button type="button" onClick={() => goTo('style-lounge')} className="text-link">
              Visit The Style Lounge
            </button>
          )}
          {isSalon && (
            <button type="button" onClick={() => goTo('mod')} className="text-link">
              Visit The MOD Medspa
            </button>
          )}
          <button type="button" onClick={() => startQuiz()} className="text-link">
            Find Your Perfect Service
          </button>
          <button type="button" onClick={() => goTo('full-service-menu')} className="text-link">
            Our Full Service Menu
          </button>
          <button type="button" onClick={() => goTo('products')} className="text-link">
            Our Products
          </button>
        </div>
      </div>
    </div>
  )
}
