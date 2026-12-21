import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { BeforeAfterPhoto } from '../data/beforeAfter'

export function BeforeAfterLightbox({
  photos,
  activeId,
  onClose,
  onSelect,
}: {
  photos: BeforeAfterPhoto[]
  activeId: string | null
  onClose: () => void
  onSelect: (id: string) => void
}) {
  const index = photos.findIndex((photo) => photo.id === activeId)
  const photo = index >= 0 ? photos[index] : null
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const onSelectRef = useRef(onSelect)

  useEffect(() => {
    onCloseRef.current = onClose
    onSelectRef.current = onSelect
  }, [onClose, onSelect])

  useEffect(() => {
    if (!photo) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (photos.length < 2) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onSelectRef.current(photos[(index + 1) % photos.length].id)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onSelectRef.current(photos[(index - 1 + photos.length) % photos.length].id)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [photo, index, photos])

  if (!photo) return null

  const hasNeighbors = photos.length > 1
  const showPrevious = () => {
    if (!hasNeighbors) return
    onSelect(photos[(index - 1 + photos.length) % photos.length].id)
  }
  const showNext = () => {
    if (!hasNeighbors) return
    onSelect(photos[(index + 1) % photos.length].id)
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-espresso"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="before-after-lightbox-title"
        className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 py-5 text-ivory sm:px-6 sm:py-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-nav text-[11px] uppercase tracking-[0.18em] text-brass">Before & After</p>
            <h2
              id="before-after-lightbox-title"
              className="mt-2 font-display text-[1.65rem] font-bold leading-tight sm:text-[2rem]"
            >
              {photo.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="tap shrink-0 border border-ivory/40 px-4 font-nav text-[11px] uppercase tracking-[0.16em] text-ivory"
          >
            Close
          </button>
        </div>

        <img
          src={photo.image}
          alt={`Before and after photograph: ${photo.title}`}
          className="mx-auto mt-5 aspect-square w-full max-w-[min(100%,68svh)] border border-ivory/15 object-cover shadow-sm"
        />

        <div className="mx-auto mt-5 flex w-full max-w-[min(100%,68svh)] items-center justify-between gap-3">
          <button
            type="button"
            onClick={showPrevious}
            disabled={!hasNeighbors}
            className="tap border border-ivory/40 px-4 font-nav text-[11px] uppercase tracking-[0.16em] text-ivory disabled:opacity-40"
          >
            Previous
          </button>
          <p className="font-nav text-[11px] uppercase tracking-[0.16em] text-ivory/70">
            {index + 1} of {photos.length}
          </p>
          <button
            type="button"
            onClick={showNext}
            disabled={!hasNeighbors}
            className="tap border border-ivory/40 px-4 font-nav text-[11px] uppercase tracking-[0.16em] text-ivory disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
