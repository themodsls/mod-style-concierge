import { useState } from 'react'
import { brands } from '../data/brands'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { isKioskMode } from '../lib/kiosk'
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
  const canGoBack = screen !== 'welcome' && (history.length > 0 || (screen === 'quiz' && quizStep > 0))

  const closePanels = () => {
    setMenuOpen(false)
    setBookOpen(false)
  }

  const navigate = (action: () => void) => {
    action()
    closePanels()
  }

  return (
    <header className="sticky top-0 z-40 border-b-4 border-brick bg-espresso/95 text-ivory backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => navigate(goHome)}
          className="tap text-left font-display text-[1.35rem] font-bold leading-none md:text-[1.55rem]"
          aria-label="Empowering Beauty home"
        >
          Empowering Beauty
        </button>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          <button type="button" onClick={() => navigate(() => goTo('mod'))} className="font-nav text-[11px] uppercase tracking-[0.14em]">
            MOD Medspa
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('style-lounge'))}
            className="font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            Style Lounge
          </button>
          <button
            type="button"
            onClick={() => navigate(openFullServiceMenu)}
            className="font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            {FULL_SERVICE_MENU_TITLE}
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('products'))}
            className="font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            {PRODUCTS_TITLE}
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('instagram'))}
            className="font-nav text-[11px] uppercase tracking-[0.14em]"
          >
            Instagram
          </button>
          <button
            type="button"
            onClick={() => {
              setBookOpen((open) => !open)
              setMenuOpen(false)
            }}
            className="border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.14em] text-brass"
          >
            Book
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('treatment-plans'))}
            className="font-nav text-[11px] uppercase tracking-[0.14em] text-brass"
          >
            Plans
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open)
              setBookOpen(false)
            }}
            className="font-nav text-[11px] uppercase tracking-[0.14em]"
            aria-expanded={menuOpen}
          >
            Menu
          </button>
        </nav>

        <div className="flex items-center gap-4 xl:hidden">
          <button
            type="button"
            onClick={() => {
              setBookOpen((open) => !open)
              setMenuOpen(false)
            }}
            className="border-b border-brass pb-0.5 font-nav text-[11px] uppercase tracking-[0.16em] text-brass"
          >
            Book
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open)
              setBookOpen(false)
            }}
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

      {menuOpen && (
        <div className="border-t border-walnut bg-plaster px-4 py-5 text-charcoal md:px-8">
          <div className="mx-auto grid max-w-[1180px] gap-1">
            {canGoBack && (
              <button type="button" onClick={() => navigate(goBack)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
                Back
              </button>
            )}
            <button type="button" onClick={() => navigate(() => goTo('mod'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              MOD Medspa
            </button>
            <button type="button" onClick={() => navigate(() => goTo('style-lounge'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              Style Lounge
            </button>
            <button type="button" onClick={() => navigate(() => goTo('instagram'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] xl:hidden">
              Instagram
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
