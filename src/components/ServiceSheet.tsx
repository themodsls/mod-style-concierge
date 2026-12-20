import { brands } from '../data/brands'
import { useConcierge } from '../context/ConciergeContext'

export function ServiceSheet() {
  const { previewService, closePreview, toggleWishlist, wishlistIds, openQr } = useConcierge()
  if (!previewService) return null

  const brand = brands[previewService.brand]
  const saved = wishlistIds.includes(previewService.id)
  const price = previewService.specialPrice ?? previewService.price

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/45 p-0 md:items-center md:p-6">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-nude bg-cream shadow-xl">
        {previewService.photo ? (
          <div className="photo-frame">
            <img src={previewService.photo} alt={previewService.name} />
          </div>
        ) : (
          <div className="flex min-h-36 items-end bg-ivory px-6 py-8">
            <p className="font-display text-4xl text-charcoal">{previewService.name}</p>
          </div>
        )}
        <div className="space-y-4 p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2 py-1 font-nav text-[11px] uppercase tracking-[0.16em] ${
                previewService.brand === 'mod'
                  ? 'bg-nude text-charcoal'
                  : 'bg-mint text-ink'
              }`}
            >
              {brand.shortName}
            </span>
            {previewService.specialPrice && (
              <span className="bg-gold px-2 py-1 font-nav text-[11px] uppercase tracking-[0.16em] text-cream">
                December Special
              </span>
            )}
          </div>
          <h2 className="font-display text-3xl text-charcoal">{previewService.name}</h2>
          <p className="font-nav text-lg text-gold">
            {price}
            {previewService.specialPrice && (
              <span className="ml-2 text-sm text-charcoal/60 line-through">
                {previewService.price}
              </span>
            )}
          </p>
          {previewService.specialNote && (
            <p className="font-body text-sm text-charcoal/80">{previewService.specialNote}</p>
          )}
          <p className="font-body leading-relaxed text-charcoal">{previewService.description}</p>
          {previewService.details && (
            <p className="font-body text-sm leading-relaxed text-charcoal/80">
              {previewService.details}
            </p>
          )}
          {previewService.infoUrl && (
            <a
              href={previewService.infoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex tap items-center font-nav text-sm uppercase tracking-[0.14em] text-teal underline"
            >
              Learn more online
            </a>
          )}
          <div className="grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => toggleWishlist(previewService.id)}
              className="tap border border-charcoal px-3 font-nav text-xs uppercase tracking-[0.14em]"
            >
              {saved ? 'Saved to Beauty Day' : 'Add to My Beauty Day'}
            </button>
            <a
              href={previewService.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="tap flex items-center justify-center border border-charcoal bg-charcoal px-3 font-nav text-xs uppercase tracking-[0.14em] text-cream"
            >
              Book on Phorest
            </a>
            <button
              type="button"
              onClick={() => openQr(`Book ${brand.shortName}`, previewService.bookingUrl)}
              className="tap border border-tan px-3 font-nav text-xs uppercase tracking-[0.14em]"
            >
              Scan QR on Phone
            </button>
          </div>
          <button
            type="button"
            onClick={closePreview}
            className="tap w-full border border-nude font-nav text-xs uppercase tracking-[0.16em]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
