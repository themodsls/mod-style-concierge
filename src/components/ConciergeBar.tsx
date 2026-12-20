import { useState } from 'react'
import { brands } from '../data/brands'
import { useConcierge } from '../context/ConciergeContext'
import { isKioskMode } from '../lib/kiosk'

export function ConciergeBar() {
  const {
    screen,
    history,
    quizStep,
    wishlistIds,
    goHome,
    goBack,
    startQuiz,
    resetGuest,
    openBeautyDay,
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
    <header className="sticky top-0 z-40 border-b-4 border-terracotta bg-peach/95 text-charcoal backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => navigate(goHome)}
          className="tap text-left font-display text-[1.35rem] font-bold leading-none md:text-[1.55rem]"
          aria-label="Empowering Beauty home"
        >
          Empowering Beauty
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <button type="button" onClick={() => navigate(() => goTo('mod'))} className="font-nav text-[11px] uppercase tracking-[0.16em]">
            MOD Medspa
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('style-lounge'))}
            className="font-nav text-[11px] uppercase tracking-[0.16em]"
          >
            Style Lounge
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('instagram'))}
            className="font-nav text-[11px] uppercase tracking-[0.16em]"
          >
            Instagram
          </button>
          <button
            type="button"
            onClick={() => {
              setBookOpen((open) => !open)
              setMenuOpen(false)
            }}
            className="border-b border-terracotta pb-0.5 font-nav text-[11px] uppercase tracking-[0.16em] text-terracotta"
          >
            Book
          </button>
          <button
            type="button"
            onClick={() => navigate(() => goTo('treatment-plans'))}
            className="font-nav text-[11px] uppercase tracking-[0.16em] text-terracotta"
          >
            Plans
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open)
              setBookOpen(false)
            }}
            className="font-nav text-[11px] uppercase tracking-[0.16em]"
            aria-expanded={menuOpen}
          >
            Menu
          </button>
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setBookOpen((open) => !open)
              setMenuOpen(false)
            }}
            className="border-b border-terracotta pb-0.5 font-nav text-[11px] uppercase tracking-[0.16em] text-terracotta"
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
            <span className="block h-px w-5 bg-charcoal" />
            <span className="block h-px w-5 bg-charcoal" />
          </button>
        </div>
      </div>

      {bookOpen && (
        <div className="border-t border-clay bg-blush px-4 py-4 md:px-8">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-3 sm:flex-row">
            <a
              href={brands.mod.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book"
              onClick={closePanels}
            >
              Book The MOD Medspa
            </a>
            <a
              href={brands['style-lounge'].bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-book-teal"
              onClick={closePanels}
            >
              Book The Style Lounge
            </a>
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-clay bg-palemint px-4 py-5 md:px-8">
          <div className="mx-auto grid max-w-[1180px] gap-1">
            {canGoBack && (
              <button type="button" onClick={() => navigate(goBack)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
                Back
              </button>
            )}
            <button type="button" onClick={() => navigate(() => goTo('mod'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] lg:hidden">
              MOD Medspa
            </button>
            <button type="button" onClick={() => navigate(() => goTo('style-lounge'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] lg:hidden">
              Style Lounge
            </button>
            <button type="button" onClick={() => navigate(() => goTo('instagram'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] lg:hidden">
              Instagram
            </button>
            <button type="button" onClick={() => navigate(() => startQuiz())} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              Find Your Perfect Service
            </button>
            <button type="button" onClick={() => navigate(() => goTo('treatment-plans'))} className="tap text-left font-nav text-sm uppercase tracking-[0.14em] text-terracotta">
              I'm ready for a total transformation
            </button>
            <button type="button" onClick={() => navigate(openBeautyDay)} className="tap text-left font-nav text-sm uppercase tracking-[0.14em]">
              My Beauty Day{wishlistIds.length > 0 ? ` (${wishlistIds.length})` : ''}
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