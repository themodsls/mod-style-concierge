import { useEffect, useState } from 'react'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import { toQrSvg } from '../lib/qr'

export function QrModal() {
  const { qrTarget, closeQr } = useConcierge()
  const [svg, setSvg] = useState('')

  useEffect(() => {
    let cancelled = false
    if (!qrTarget) return
    toQrSvg(qrTarget.url).then((markup) => {
      if (!cancelled) setSvg(markup)
    })
    return () => {
      cancelled = true
    }
  }, [qrTarget])

  if (!qrTarget) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4">
      <div className="w-full max-w-md border border-blush bg-ivory p-6 text-center">
        <p className="eyebrow">Scan QR on Phone</p>
        <h2 className="mt-2 font-display text-3xl text-charcoal">{qrTarget.title}</h2>
        <div
          className="mx-auto mt-4 w-[220px] bg-ivory"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <p className="mt-3 break-all font-body text-sm text-charcoal/80">{qrTarget.url}</p>
        <ReferralReminder />
        <button type="button" onClick={closeQr} className="btn-book mt-5 w-full">
          Close
        </button>
      </div>
    </div>
  )
}
