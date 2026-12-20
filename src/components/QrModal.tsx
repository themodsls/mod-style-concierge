import { useEffect, useState } from 'react'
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
      <div className="w-full max-w-md border border-nude bg-cream p-6 text-center shadow-xl">
        <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Scan QR on Phone</p>
        <h2 className="mt-2 font-display text-3xl text-charcoal">{qrTarget.title}</h2>
        <div
          className="mx-auto mt-4 w-[220px] bg-cream"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <p className="mt-3 break-all font-body text-sm text-charcoal/80">{qrTarget.url}</p>
        <button
          type="button"
          onClick={closeQr}
          className="tap mt-5 w-full border border-charcoal bg-charcoal font-nav text-sm uppercase tracking-[0.16em] text-cream"
        >
          Close
        </button>
      </div>
    </div>
  )
}
