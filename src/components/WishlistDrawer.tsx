import { useEffect, useState } from 'react'
import { brands } from '../data/brands'
import { getService } from '../data/services'
import { useConcierge } from '../context/ConciergeContext'
import { toQrSvg } from '../lib/qr'
import type { BrandId } from '../types'

function BrandQr({ brand }: { brand: BrandId }) {
  const [svg, setSvg] = useState('')
  const url = brands[brand].bookingUrl

  useEffect(() => {
    toQrSvg(url).then(setSvg)
  }, [url])

  return (
    <div className="mt-3 space-y-2">
      <div className="w-[148px]" dangerouslySetInnerHTML={{ __html: svg }} />
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="tap inline-flex items-center border border-charcoal bg-charcoal px-3 font-nav text-xs uppercase tracking-[0.14em] text-cream"
      >
        Book on Phorest
      </a>
    </div>
  )
}

export function WishlistDrawer() {
  const { wishlistOpen, setWishlistOpen, wishlistIds, toggleWishlist, clearWishlist } =
    useConcierge()

  if (!wishlistOpen) return null

  const items = wishlistIds
    .map((id) => getService(id))
    .filter((service) => Boolean(service))

  const grouped = {
    mod: items.filter((service) => service?.brand === 'mod'),
    'style-lounge': items.filter((service) => service?.brand === 'style-lounge'),
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-charcoal/40">
      <aside className="flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-nude px-4 py-4">
          <div>
            <p className="font-nav text-xs uppercase tracking-[0.18em] text-gold">Wishlist</p>
            <h2 className="font-display text-3xl">My Beauty Day</h2>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            className="tap border border-tan px-3 font-nav text-xs uppercase tracking-[0.14em]"
          >
            Close
          </button>
        </div>
        <div className="kiosk-scroll flex-1 space-y-6 overflow-y-auto p-4">
          {items.length === 0 && (
            <p className="font-body text-charcoal/80">
              Your Beauty Day is empty. Add services from either studio as you explore.
            </p>
          )}
          {(['mod', 'style-lounge'] as BrandId[]).map((brand) => {
            const list = grouped[brand]
            if (list.length === 0) return null
            return (
              <section key={brand}>
                <h3 className="font-nav text-sm uppercase tracking-[0.16em] text-charcoal">
                  {brands[brand].name}
                </h3>
                <ul className="mt-3 space-y-3">
                  {list.map((service) =>
                    service ? (
                      <li key={service.id} className="flex gap-3 border border-nude bg-white p-2">
                        {service.photo ? (
                          <img
                            src={service.photo}
                            alt=""
                            className="h-16 w-20 object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-20 items-center justify-center bg-ivory font-serif text-lg">
                            {service.name.slice(0, 1)}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-nav text-sm uppercase tracking-[0.08em]">{service.name}</p>
                          <p className="font-body text-sm text-gold">
                            {service.specialPrice ?? service.price}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(service.id)}
                            className="mt-1 font-nav text-xs uppercase tracking-[0.12em] text-teal"
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    ) : null,
                  )}
                </ul>
                <BrandQr brand={brand} />
              </section>
            )
          })}
        </div>
        {items.length > 0 && (
          <div className="border-t border-nude p-4">
            <button
              type="button"
              onClick={clearWishlist}
              className="tap w-full border border-charcoal font-nav text-xs uppercase tracking-[0.16em]"
            >
              Clear My Beauty Day
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
