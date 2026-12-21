import { useState } from 'react'
import { brands, CHERRY_COMPLIANCE, CHERRY_FINANCING } from '../data/brands'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { isKioskMode } from '../lib/kiosk'
import { BEFORE_AFTER_TITLE } from '../data/beforeAfter'
import { FULL_SERVICE_MENU_TITLE, PRODUCTS_TITLE } from '../lib/routes'

export function ConciergeBar() {
  const {
    screen,
    history,
    quizStep,
    goHome,
    goBack,
    startQuiz,
    resetGuest,
    openFullServiceMenu,
    goTo,
  } = useConcierge()
  const kiosk = isKioskMode()
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookOpen, setBookOpen] = useState(false)
  const [payOpen, setPayOpen] = useState(false)
  const canGoBack = screen !== 'welcome' && (history.length > 0 || (screen === 'quiz' && quizStep > 0))

  const closePanels = () => {
    setMenuOpen(false)
    setBookOpen(false)
    setPayOpen(false)
  }

  const navigate = (action: () => void) => {
    action()
    closePanels()
  }

  const toggleBook = () => {
    setBookOpen((open) => !open)
    setMenuOpen(false)
    setPayOpen(false)
  }

  const togglePay = () => {
    setPayOpen((open) => !open)
    setMenuOpen(false)
    setBookOpen(false)
  }

  const toggleMenu = () => {
    setMenuOpen((open) => !open)
    setBookOpen(false)
    setPayOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b-4 border-brick bg-espresso/95 text-ivory backdrop-blur">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => navigate(goHome)}
          className="tap shrink-0 text-left font-display text-[1.35rem] font-bold leading-none md:text-[1.55rem]"
          aria-label="Empowering Beauty home"
        >
          Empowering Beauty
        </button>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          <button type="button" onClick={() => navigate(() => goTo('mod'))} className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]">
            MOD Medspa
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('style-lounge'))}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            Style Lounge
          </button>
          <button
            type="button"
            onClick={() => navigate(openFullServiceMenu)}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            {FULL_SERVICE_MENU_TITLE}
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('products'))}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            {PRODUCTS_TITLE}
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('instagram'))}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            Instagram
          </button>
          <button
            type="button"
            onClick={toggleBook}
            className="whitespace-nowrap border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.14em] text-brass"
            aria-expanded={bookOpen}
          >
            Book
          </button>
          <button
            type="button"
            onClick={togglePay}
            className="whitespace-nowrap border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.14em] text-brass"
            aria-expanded={payOpen}
          >
            Flexible Pay
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('treatment-plans'))}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em] text-brass"
          >
            Plans
          </button>
          <button
            type="button"
            onClick={toggleMenu}
            className="whitespace-nowrap font-nav text-[11px] uppercase tracking-[0.14em]"
            aria-expanded={menuOpen}
          >
            Menu
          </button>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <button
            type="button"
            onClick={toggleBook}
            className="border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.16em] text-brass"
            aria-expanded={bookOpen}
          >
            Book
          </button>
          <button
            type="button"
            onClick={togglePay}
            className="hidden border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.14em] text-brass sm:inline"
            aria-expanded={payOpen}
          >
            Flexible Pay
          </button>
          <button
            type="button"
            onClick={toggleMenu}
            className="tap flex flex-col items-center justify-center gap-1.5"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="block h-px w-5 bg-ivory" />
            <span className="block h-px w-5 bg-ivory" />
          </button>
        </div>
      </div>

      {bookOpen && (
        <div className="border-t border-walnut bg-linen px-4 py-4 text-charcoal md:px-8">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-3 sm:flex-row">
            <a
              href={brands.mod.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book"
              data-track-detail="Book The MOD Medspa"
              onClick={closePanels}
            >
              Book The MOD Medspa
            </a>
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-teal"
              data-track-detail="Book The Style Lounge"
              onClick={closePanels}
            >
              Book The Style Lounge
            </a>
          </div>
          <div className="mx-auto max-w-[1180px]">
            <ReferralReminder />
          </div>
        </div>
      )}

      {payOpen && (
        <div className="border-t border-walnut bg-linen px-4 py-5 text-charcoal md:px-8">
          <div className="mx-auto max-w-[1180px]">
            <p className="eyebrow">Flexible pay</p>
            <h2 className="mt-2 font-display text-[1.45rem] leading-tight md:text-[1.7rem]">
              Pay over time with Cherry
            </h2>
            <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/85 md:text-base">
              Choose the location you are visiting, then apply in a few minutes. Each studio has its
              own Cherry application.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <a
                href={CHERRY_FINANCING.mod}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-book"
                data-track-detail="Flexible Pay The MOD Medspa"
                onClick={closePanels}
              >
                The MOD Medspa
              </a>
              <a
                href={CHERRY_FINANCING['style-lounge']}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-book-teal"
                data-track-detail="Flexible Pay The Style Lounge Salon"
                onClick={closePanels}
              >
                The Style Lounge Salon
              </a>
            </div>
            <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-charcoal/70">
              {CHERRY_COMPLIANCE}
            </p>
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-walnut bg-plaster px-4 py-5 text-charcoal md:px-8">
          <div className="mx-auto grid max-w-[1180px] gap-1">
            {canGoBack && (
              <button type="button" onClick={() => navigate(goBack)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate(() => goTo('before-after'))}
              className="tap text-left font-nav text-sm uppercase tracking-[0.14em] text-brick"
            >
              {BEFORE_AFTER_TITLE}
            </button>
            <button type="button" onClick={() => navigate(() => goTo('mod'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              MOD Medspa
            </button>
            <button type="button" onClick={() => navigate(() => goTo('style-lounge'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              Style Lounge
            </button>
            <button type="button" onClick={() => navigate(() => goTo('instagram'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              Instagram
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setBookOpen(false)
                setPayOpen(true)
              }}
              className="tap text-left font-nav text-sm uppercase tracking-[0.14em] text-brick"
            >
              Flexible Pay
            </button>
            <button type="button" onClick={() => navigate(() => startQuiz())} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              Find Your Perfect Service
            </button>
            <button type="button" onClick={() => navigate(() => goTo('treatment-plans'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] text-brick">
              I'm ready for a total transformation
            </button>
            <button type="button" onClick={() => navigate(openFullServiceMenu)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              {FULL_SERVICE_MENU_TITLE}
            </button>
            <button type="button" onClick={() => navigate(() => goTo('products'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              {PRODUCTS_TITLE}
            </button>
            <button type="button" onClick={() => navigate(() => goTo('beauty-edit'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              The Beauty Edit
            </button>
            <button type="button" onClick={() => navigate(() => goTo('all'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              All services
            </button>
            {kiosk && (
              <button type="button" onClick={() => navigate(resetGuest)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
                Reset for Next Guest
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
