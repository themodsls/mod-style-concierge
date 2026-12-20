import { BeholdFeed } from '../components/BeholdFeed'
import { BEHOLD_FEEDS } from '../data/behold'
import { brands } from '../data/brands'
import { assetUrl } from '../lib/assets'

const salonPreview = [
  {
    src: assetUrl('assets/style-lounge-styling-stations-in-action.jpg'),
    alt: 'Stylists working with clients at The Style Lounge Salon',
  },
  {
    src: assetUrl('assets/style-lounge-reception-desk-team.jpg'),
    alt: 'Style Lounge team members at the reception desk',
  },
  {
    src: assetUrl('assets/style-lounge-vintage-dryer-chairs.jpg'),
    alt: 'Vintage dryer chairs inside The Style Lounge Salon',
  },
]

export function InstagramScreen() {
  return (
    <div className="fade-up bg-terrazzo">
      <section className="mx-auto max-w-[1024px] px-5 py-12 md:px-8 md:py-16">
        <p className="eyebrow">Both studios</p>
        <h1 className="mt-3 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">Fresh from both chairs</h1>
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
          Follow The MOD Medspa and The Style Lounge Salon for current work from both businesses
          under one downtown roof.
        </p>
        <div className="mt-6 flex flex-wrap gap-5">
          <a
            href={brands.mod.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            @themodmedspa
          </a>
          <a
            href={brands['style-lounge'].instagram}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            @styleloungesalon
          </a>
        </div>
      </section>

      <section className="border-t border-blush bg-white">
        <div className="mx-auto max-w-[1024px] px-5 py-12 md:px-8">
          <p className="eyebrow">The MOD Medspa</p>
          <h2 className="mt-2 font-display text-[1.7rem] md:text-[2rem]">@themodmedspa</h2>
          <a
            href={brands.mod.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-link mt-3"
          >
            Follow @themodmedspa on Instagram
          </a>
          {BEHOLD_FEEDS.mod ? <BeholdFeed feedId={BEHOLD_FEEDS.mod} /> : null}
        </div>
      </section>

      <section className="border-t border-stone bg-terrazzo">
        <div className="mx-auto max-w-[1024px] px-5 py-12 md:px-8">
          <p className="eyebrow">The Style Lounge Salon</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold text-slcharcoal md:text-[2rem]">
            @styleloungesalon
          </h2>
          <a
            href={brands['style-lounge'].instagram}
            target="_blank"
            rel="noreferrer"
            className="text-link mt-3"
          >
            Follow @styleloungesalon on Instagram
          </a>
          {BEHOLD_FEEDS.styleLounge ? (
            <BeholdFeed feedId={BEHOLD_FEEDS.styleLounge} />
          ) : (
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {salonPreview.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className="h-64 w-full object-cover md:h-72"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
