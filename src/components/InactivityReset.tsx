import { useEffect, useRef, useState } from 'react'
import { useConcierge } from '../context/ConciergeContext'
import { isKioskMode } from '../lib/kiosk'

const IDLE_MS = 3 * 60 * 1000
const COUNTDOWN_SECONDS = 15

export function InactivityReset() {
  const { screen, resetGuest } = useConcierge()
  const kiosk = isKioskMode()
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)
  const idleTimer = useRef<number | null>(null)
  const countdownTimer = useRef<number | null>(null)

  useEffect(() => {
    const clearTimers = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current)
      if (countdownTimer.current) window.clearInterval(countdownTimer.current)
      idleTimer.current = null
      countdownTimer.current = null
    }

    const startIdle = () => {
      clearTimers()
      setSecondsLeft(null)
      if (!kiosk || screen === 'welcome') return
      idleTimer.current = window.setTimeout(() => {
        setSecondsLeft(COUNTDOWN_SECONDS)
        countdownTimer.current = window.setInterval(() => {
          setSecondsLeft((current) => {
            if (current === null) return current
            if (current <= 1) {
              window.clearInterval(countdownTimer.current ?? undefined)
              resetGuest()
              return null
            }
            return current - 1
          })
        }, 1000)
      }, IDLE_MS)
    }

    const onActivity = () => startIdle()
    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'scroll',
      'touchstart',
      'click',
    ]
    events.forEach((event) => window.addEventListener(event, onActivity, { passive: true }))
    startIdle()

    return () => {
      clearTimers()
      events.forEach((event) => window.removeEventListener(event, onActivity))
    }
  }, [screen, resetGuest, kiosk])

  if (secondsLeft === null) return null

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div className="border border-blush bg-ivory px-5 py-4 text-center">
        <p className="font-nav text-sm uppercase tracking-[0.18em] text-charcoal">
          Still exploring? Tap anywhere to stay
        </p>
        <p className="mt-1 font-body text-sm text-charcoal/80">
          Returning to welcome in {secondsLeft}s
        </p>
      </div>
    </div>
  )
}
