import { ADDRESS_FULL, SHARED_HOURS_LINE, brands } from '../data/brands'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { assetUrl } from '../lib/assets'
import { BEFORE_AFTER_TITLE } from '../data/beforeAfter'
import { FULL_SERVICE_MENU_TITLE, PRODUCTS_TITLE } from '../lib/routes'

export function SiteFooter() {
  const { openQr, goTo, openFullServiceMenu, startQuiz } = useConcierge()

  return (
    <footer className="bg-espresso text-ivory">
      <div className="h-2 bg-gradient-to-r from-brick via-cognac to-walnut" />
      <div className="border-b border-ivory/20 bg-walnut">
        <div className="mx-auto max-w-[1180px] px-5 py-8 md:px-8">
          <p className="font-nav text-[11px] uppercase tracking-[0.18em] text-brass">Visit</p>
          <p className="mt-3 font-body text-base">{ADDRESS_FULL}</p>
          <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-ivory/80">
            {SHARED_HOURS_LINE}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            <button type="button" onClick={openFullServiceMenu} className="text-link text-ivory">
              {FULL_SERVICE_MENU_TITLE}
            </button>
            <button type="button" onClick={() => goTo('products')} className="text-link text-ivory">
              {PRODUCTS_TITLE}
            </button>
            <button type="button" onClick={() => startQuiz()} className="text-link text-ivory">
              Find Your Perfect Service
            </button>
            <button type="button" onClick={() => goTo('before-after')} className="text-link text-ivory">
              {BEFORE_AFTER_TITLE}
            </button>
            <button type="button" onClick={() => goTo('treatment-plans')} className="text-link text-ivory">
              Treatment Plans
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
        <div className="border-l-4 border-brick pl-5">
          <img src={assetUrl('logos/mod-logo-footer.svg')} alt="The MOD Medspa" className="h-8 w-auto" />
          <p className="mt-4 font-body text-sm">{brands.mod.phone}</p>
          <p className="font-body text-sm">{brands.mod.email}</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              href={brands.mod.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book"
              data-track-detail="Book MOD Medspa"
            >
              Book MOD Medspa
            </a>
            <button
              type="button"
              onClick={() => openQr('Book The MOD Medspa', brands.mod.bookingUrl)}
              className="text-link text-ivory"
            >
              Scan QR
            </button>
          </div>
          <a
            href={brands.mod.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center font-nav text-[11px] uppercase tracking-[0.16em] text-blush"
          >
            Instagram
          </a>
        </div>
        <div className="border-l-4 border-cognac pl-5">
          <img
            src={assetUrl('logos/style-lounge-logo-full.svg')}
            alt="The Style Lounge Salon"
            className="h-12 w-auto"
          />
          <p className="mt-4 font-body text-sm">{brands['style-lounge'].phone}</p>
          <p className="font-body text-sm">Bridal: {brands['style-lounge'].email}</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-teal"
              data-track-detail="Book Style Lounge"
            >
              Book Style Lounge
            </a>
            <button
              type="button"
              onClick={() =>
                openQr('Book The Style Lounge Salon', brands['style-lounge'].bookingUrl)
              }
              className="text-link text-ivory"
            >
              Scan QR
            </button>
          </div>
          <a
            href={brands['style-lounge'].instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center font-nav text-[11px] uppercase tracking-[0.16em] text-blush"
          >
            Instagram
          </a>
        </div>
      </div>
      <div className="border-t border-ivory/20 px-5 py-4 text-center md:px-8">
        <ReferralReminder className="mx-auto text-ivory/80" />
      </div>
      <div className="border-t border-ivory/20 bg-brick px-5 py-5 text-center font-nav text-[11px] uppercase tracking-[0.16em] text-ivory md:px-8">
        Empowering Beauty
      </div>
    </footer>
  )
}
