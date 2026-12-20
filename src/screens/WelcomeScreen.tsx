import { ADDRESS, brands } from '../data/brands'
import { bridalCrossPromo, DECEMBER_SPECIALS_THROUGH, decemberSpecials } from '../data/specials'
import { useConcierge } from '../context/ConciergeContext'
import { assetUrl } from '../lib/assets'

export function WelcomeScreen() {
  const { goTo, startQuiz, openBeautyDay } = useConcierge()

  return (
    <div className="fade-up mx-auto max-w-[1280px] px-4 py-5 md:px-6 md:py-7">
      <section className="border border-nude bg-ivory px-5 py-6 md:px-8 md:py-8">
        <p className="font-bon text-lg text-teal">
          The MOD Medspa · The Style Lounge Salon
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-charcoal md:text-6xl">
          Empowering Beauty
        </h1>
        <p className="mt-3 max-w-3xl font-serif text-2xl text-charcoal md:text-3xl">
          Your beauty. Your wellness. Your experience.
        </p>
        <p className="mt-3 max-w-3xl font-body text-base leading-relaxed text-charcoal/85">
          Two sister studios under one roof at {ADDRESS}. Explore skin, injectables, laser, and
          wellness with The MOD Medspa, and hair, color, extensions, toppers, and bridal with The
          Style Lounge Salon.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-8 w-auto" />
          <img
            src={assetUrl('logos/style-lounge-logo-on-mod-site.png')}
            alt="The Style Lounge Salon"
            className="h-28 w-44 object-cover object-center"
          />
        </div>
        <button
          type="button"
          onClick={openBeautyDay}
          className="tap mt-5 border border-charcoal bg-charcoal px-5 font-nav text-xs uppercase tracking-[0.16em] text-cream"
        >
          Build Your Beauty Day
        </button>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => goTo('mod')}
          className="group overflow-hidden border border-nude bg-white text-left"
        >
          <div className="photo-frame">
            <img src={assetUrl('photos/mod-injectors.jpg')} alt="The MOD Medspa injectors Brenda and Amanda" />
          </div>
          <div className="space-y-3 p-4">
            <img src={assetUrl('logos/mod-logo.svg')} alt="" className="h-7 w-auto" />
            <h2 className="font-display text-3xl text-charcoal">Explore MOD Medspa</h2>
            <p className="font-body text-sm leading-relaxed text-charcoal/85">
              Skin, injectables, laser, brows, lashes, waxing, memberships, and wellness — curated
              for a confident glow.
            </p>
            <span className="inline-flex tap items-center font-nav text-xs uppercase tracking-[0.16em] text-gold">
              View the MOD menu
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => goTo('style-lounge')}
          className="group overflow-hidden border border-mint bg-white text-left"
        >
          <div className="photo-frame">
            <img src={assetUrl('photos/sl-color.jpg')} alt="Style Lounge color service" />
          </div>
          <div className="space-y-3 p-4">
            <img
              src={assetUrl('logos/style-lounge-logo-small.svg')}
              alt=""
              className="h-8 w-auto"
            />
            <h2 className="font-serif text-3xl text-ink">Explore Style Lounge</h2>
            <p className="font-body text-sm leading-relaxed text-charcoal/85">
              Haircuts, dimensional color, extensions, toppers, treatments, and bridal styling with
              seriously good vibes.
            </p>
            <span className="inline-flex tap items-center font-nav text-xs uppercase tracking-[0.16em] text-teal">
              View the salon menu
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={startQuiz}
          className="group overflow-hidden border border-gold bg-white text-left"
        >
          <div className="photo-frame">
            <img src={assetUrl('photos/mod-geneo.jpg')} alt="A relaxing glow facial" />
          </div>
          <div className="space-y-3 p-4">
            <p className="font-nav text-xs uppercase tracking-[0.18em] text-gold">60–90 seconds</p>
            <h2 className="font-display text-3xl text-charcoal">Discover Your Next Glow-Up</h2>
            <p className="font-body text-sm leading-relaxed text-charcoal/85">
              The Glow Finder Quiz is a playful, positive discovery experience across both sister
              studios — never a medical assessment.
            </p>
            <span className="inline-flex tap items-center font-nav text-xs uppercase tracking-[0.16em] text-gold">
              Start the Glow Finder
            </span>
          </div>
        </button>
      </section>

      <section className="mt-5 overflow-hidden border border-gold bg-white">
        <button
          type="button"
          onClick={() => goTo('beauty-edit')}
          className="grid w-full text-left md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="photo-frame md:aspect-auto md:min-h-[220px]">
            <img src={assetUrl('photos/mod-skincare.jpg')} alt="Editorial skincare still life" />
          </div>
          <div className="flex flex-col justify-center p-5 md:p-7">
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">The waiting-room magazine</p>
            <h2 className="mt-2 font-display text-4xl text-charcoal">The Beauty Edit</h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-charcoal/85">
              Flip through trending treatments, December notes, team spotlights, and Did You Know?
              cards from both sister studios.
            </p>
            <span className="mt-4 inline-flex tap items-center font-nav text-xs uppercase tracking-[0.16em] text-gold">
              Open The Beauty Edit
            </span>
          </div>
        </button>
      </section>

      <section className="mt-5 border border-nude bg-ivory p-5">
        <button
          type="button"
          onClick={() => goTo('transformations')}
          className="flex w-full flex-col gap-2 text-left md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">Guest gallery</p>
            <h2 className="mt-1 font-display text-3xl text-charcoal">Transformation Gallery</h2>
            <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
              Browse real before-and-after moments from both sister studios. Individual results vary.
            </p>
          </div>
          <span className="inline-flex tap items-center font-nav text-xs uppercase tracking-[0.16em] text-gold">
            View transformations
          </span>
        </button>
      </section>

      <section className="mt-5 border border-nude bg-white p-4 md:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">December 2026</p>
            <h2 className="font-display text-3xl text-charcoal">Seasonal highlights</h2>
          </div>
          <p className="font-body text-sm text-charcoal/70">Through {DECEMBER_SPECIALS_THROUGH}</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {decemberSpecials.map((special) => (
            <article key={special.id} className="border border-nude bg-ivory">
              {special.photo && (
                <div className="photo-frame">
                  <img src={special.photo} alt={special.title} />
                </div>
              )}
              <div className="p-3">
                <p className="font-nav text-lg text-gold">{special.price}</p>
                <h3 className="font-nav text-sm uppercase tracking-[0.1em]">{special.title}</h3>
                <p className="mt-1 font-body text-sm text-charcoal/75">{special.note}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 border border-mint bg-mint/30 p-4">
          <p className="font-nav text-xs uppercase tracking-[0.16em] text-teal">
            {bridalCrossPromo.title}
          </p>
          <p className="mt-1 font-body text-sm text-ink">{bridalCrossPromo.detail}</p>
        </div>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2">
        <article className="border border-nude bg-ivory p-4">
          <img src={assetUrl('logos/mod-logo.svg')} alt="The MOD Medspa" className="h-7 w-auto" />
          <p className="mt-3 font-body text-sm">{brands.mod.phone}</p>
          <p className="font-body text-sm">{brands.mod.email}</p>
          <p className="mt-2 font-body text-xs leading-relaxed text-charcoal/75">
            {brands.mod.hours.join(' · ')}
          </p>
        </article>
        <article className="border border-mint bg-white p-4">
          <img
            src={assetUrl('logos/style-lounge-logo-on-mod-site.png')}
            alt="The Style Lounge Salon"
            className="h-28 w-44 object-cover object-center"
          />
          <p className="mt-3 font-body text-sm">{brands['style-lounge'].phone}</p>
          <p className="font-body text-sm">Bridal: {brands['style-lounge'].email}</p>
          <p className="mt-2 font-body text-xs leading-relaxed text-charcoal/75">
            {brands['style-lounge'].hours.join(' · ')}
          </p>
        </article>
      </section>
    </div>
  )
}
