import { useRef, useState, type PointerEvent } from 'react'

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  title,
}: {
  beforeSrc: string
  afterSrc: string
  title: string
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    updateFromClientX(event.clientX)
  }

  return (
    <div>
      <div
        ref={frameRef}
        className="relative aspect-[3/4] w-full touch-none overflow-hidden bg-ivory"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        role="img"
        aria-label={`${title} before and after comparison`}
      >
        <img
          src={afterSrc}
          alt={`${title} after`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={beforeSrc}
          alt={`${title} before`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div
          className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-cream"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-charcoal bg-cream font-nav text-xs uppercase tracking-[0.12em]">
            ↔
          </span>
        </div>
        <span className="absolute left-3 top-3 bg-charcoal/80 px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em] text-cream">
          Before
        </span>
        <span className="absolute right-3 top-3 bg-charcoal/80 px-2 py-1 font-nav text-[10px] uppercase tracking-[0.14em] text-cream">
          After
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setPosition(100)}
          className="tap border border-tan font-nav text-xs uppercase tracking-[0.14em]"
        >
          Before
        </button>
        <button
          type="button"
          onClick={() => setPosition(50)}
          className="tap border border-charcoal bg-charcoal font-nav text-xs uppercase tracking-[0.14em] text-cream"
        >
          Split
        </button>
        <button
          type="button"
          onClick={() => setPosition(0)}
          className="tap border border-tan font-nav text-xs uppercase tracking-[0.14em]"
        >
          After
        </button>
      </div>
    </div>
  )
}
