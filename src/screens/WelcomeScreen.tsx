import { CherryFinancingBand } from '../components/CherryFinancing'
import { PartlineTopperSpotlight } from '../components/PartlineTopperSpotlight'
import { ReferralReminder } from '../components/ReferralReminder'
import { SkinHairQualifier } from '../components/SkinHairQualifier'
import { TransformationCard } from '../components/TransformationCard'
import { BEFORE_AFTER_DISCLAIMER, BEFORE_AFTER_TITLE, beforeAfterForStudio } from '../data/beforeAfter'
import { bridalCrossPromo, DECEMBER_SPECIALS_THROUGH, decemberSpecials } from '../data/specials'
import { QUIZ_TITLE } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'
import { assetUrl } from '../lib/assets'

export function WelcomeScreen() {
  const { goTo, startQuiz, openFullServiceMenu } = useConcierge()

  return (
    <div className="fade-up">
      <section className="border-b-4 border-brick bg-walnut text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 pb-4 pt-4 md:px-8 md:pb-5 md:pt-5">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-camel">417 North Main Street, Austin, MN</p>
          <h1 className="mt-2 max-w-4xl text-balance font-display text-[1.7rem] font-bold leading-[1.12] text-ivory sm:mt-3 sm:text-[2.25rem] md:text-[2.85rem] lg:text-[3.15rem]">
            Welcome to The Style Lounge Salon and The MOD Medspa.
          </h1>
          <p className="mt-2 max-w-3xl font-display text-[1.25rem] font-semibold leading-snug text-ivory sm:mt-3 md:text-[1.85rem]">
            Together, we are Empowering Beauty.
          </p>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-3 md:px-8 md:py-4">
          <p className="eyebrow">{QUIZ_TITLE}</p>
          <h2 className="mt-2 font-display text-[1.7rem] font-bold leading-tight sm:text-[1.9rem] md:text-[2.45rem]">
            {QUIZ_TITLE}
          </h2>
          <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-charcoal/85 sm:hidden">
            Skin or Hair today? (Picking both is also welcome!)
          </p>
          <p className="mt-2 hidden max-w-2xl font-body text-base leading-relaxed text-charcoal/85 sm:block">
            Are you looking for Skin or Hair today? Choose a path and we will guide you to real
            services from the menu, in everyday words. (Picking both is also welcome!)
          </p>
          <div className="mt-4">
            <SkinHairQualifier onChoose={(path) => startQuiz(path)} />
            <TransformationCard onOpen={() => goTo('treatment-plans')} />
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <article className="border-t-4 border-brick bg-linen">
          <img
            src={assetUrl('photos/mod-team-group.jpg')}
            alt="The MOD Medspa team"
            className="aspect-[4/3] w-full object-cover object-top"
          />
          <div className="px-5 py-8 md:px-8">
            <img src={assetUrl('logos/mod-logo.svg')} alt="" className="h-7 w-auto" />
            <h2 className="mt-4 font-display text-[1.85rem] font-bold leading-tight">The MOD Medspa</h2>
            <p className="mt-3 font-body text-base leading-relaxed text-charcoal/85">
              Modern aesthetics, skin health, and elevated self-care, with beginner-friendly names
              for injectables, facials, laser, brows, and wellness. Come curious. Leave clearer.
            </p>
            <button type="button" onClick={() => goTo('mod')} className="btn-book mt-5">
              Enter The MOD Medspa
            </button>
          </div>
        </article>
        <article className="border-t-4 border-walnut bg-terrazzo">
          <img
            src={assetUrl('assets/style-lounge-hero-team.jpg')}
            alt="The Style Lounge Salon team in front of the arched styling stations"
            className="aspect-[4/3] w-full object-cover object-center"
          />
          <div className="px-5 py-8 md:px-8">
            <img
              src={assetUrl('logos/style-lounge-logo-dark.svg')}
              alt=""
              className="h-11 w-auto"
            />
            <h2 className="mt-4 font-display text-[1.85rem] font-bold leading-tight text-slcharcoal">
              The Style Lounge Salon
            </h2>
            <p className="mt-3 font-body text-base leading-relaxed text-charcoal/85">
              Hair artistry, dimensional color, extensions, and bridal styling in a salon that
              shares the same downtown address. Good hair days, professionally plotted.
            </p>
            <button type="button" onClick={() => goTo('style-lounge')} className="btn-book-teal mt-5">
              Enter The Style Lounge
            </button>
          </div>
        </article>
      </section>

      <section className="border-b-4 border-walnut bg-terrazzo">
        <div className="mx-auto max-w-[1180px]">
          <PartlineTopperSpotlight />
        </div>
      </section>

      <section className="border-y-4 border-brick bg-linen">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{BEFORE_AFTER_TITLE}</p>
              <h2 className="mt-2 font-display text-[1.7rem] font-bold md:text-[2rem]">Real client photographs</h2>
              <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
                Skin results from The MOD Medspa and hair transformations from The Style Lounge
                Salon.
              </p>
            </div>
            <button type="button" onClick={() => goTo('before-after')} className="btn-book">
              View the gallery
            </button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {beforeAfterForStudio('skin').slice(0, 4).map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => goTo('before-after')}
                className="text-left"
              >
                <span className="block aspect-square overflow-hidden border border-stone bg-ivory shadow-sm">
                  <img src={photo.image} alt="" className="h-full w-full object-cover" />
                </span>
                <span className="mt-2 block font-display text-[0.95rem] font-bold leading-snug sm:text-[1.05rem]">
                  {photo.title}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-6 font-body text-sm text-charcoal/60">{BEFORE_AFTER_DISCLAIMER}</p>
        </div>
      </section>

      <section className="bg-plaster">
        <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-12 md:grid-cols-2 md:gap-10 md:px-8 md:py-16">
          <article className="border-l-4 border-brick bg-linen px-5 py-6">
            <h2 className="font-display text-[1.45rem] font-bold leading-tight text-charcoal md:text-[1.65rem]">
              Our Story
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-charcoal/85">
              The Style Lounge Salon has been part of downtown Austin since 2010, founded by Lindsey
              Compton to bring elevated hair artistry and a warm, personal salon experience home to
              our community. In 2022, Lindsey and Betsy Morem launched The MOD Medspa to bring that
              same standard to medical aesthetics and advanced skincare—so neighbors wouldn't have to
              travel to Rochester or the Twin Cities for trusted, approachable care. Today, both
              studios are reunited under one restored historic roof at 417 North Main Street.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <figure>
                <img
                  src={assetUrl('photos/mod-team-group.jpg')}
                  alt="The MOD Medspa team"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
                <figcaption className="mt-2 font-nav text-[11px] uppercase tracking-[0.14em] text-brick">
                  The MOD Medspa
                </figcaption>
              </figure>
              <figure>
                <img
                  src={assetUrl('assets/style-lounge-hero-team.jpg')}
                  alt="The Style Lounge Salon team"
                  className="aspect-[4/3] w-full object-cover object-[center_28%]"
                />
                <figcaption className="mt-2 font-nav text-[11px] uppercase tracking-[0.14em] text-walnut">
                  The Style Lounge Salon
                </figcaption>
              </figure>
            </div>
          </article>
          <article className="border-l-4 border-brass bg-walnut px-5 py-6 text-ivory">
            <h2 className="font-display text-[1.45rem] font-bold leading-tight text-ivory md:text-[1.65rem]">
              Our Why
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-ivory/90">
              We believe living in a smaller community should never mean compromising on quality,
              expertise, or how you feel when you walk through the door. Whether you're sitting in a
              styling chair or exploring skincare and aesthetic treatments for the first time, our
              why is simple: helping you feel seen, heard, educated, and genuinely
              confident—never intimidated—while building meaningful careers for our team and
              investing in a thriving downtown Austin we're proud to call home.
            </p>
            <img
              src={assetUrl('photos/betsy-lindsey-our-why.jpg')}
              alt="Lindsey Compton and Betsy Morem, founders of The Style Lounge Salon and The MOD Medspa"
              width={456}
              height={375}
              className="mt-6 h-auto w-full max-w-[456px] object-cover"
            />
          </article>
        </div>
      </section>

      <section className="relative border-y-4 border-ochre">
        <img
          src={assetUrl('photos/storefront.jpg')}
          alt="Downtown storefront for The MOD Medspa and The Style Lounge Salon"
          className="h-[42vh] w-full object-cover object-center md:h-[52vh]"
        />
      </section>

      <section className="bg-espresso text-ivory">
        <div className="mx-auto grid max-w-[1180px] md:grid-cols-[1.15fr_0.85fr]">
          <img
            src={assetUrl('photos/reception.jpg')}
            alt="Reception desk with flowers and skincare shelves"
            className="h-[320px] w-full object-cover md:h-full md:min-h-[420px]"
          />
          <div className="flex flex-col justify-center px-5 py-10 md:px-10">
            <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-brass">One destination</p>
            <h2 className="mt-3 font-display text-[1.7rem] font-bold leading-tight md:text-[2rem]">
              Luxury Hair and Skin - Under One Roof
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-ivory/90">
              Walk in for a facial, a color appointment, or both. The reception and retail lounge
              open onto both studios, so the day can move easily from one chair to the next —
              no hallway pep talk required.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">December 2026</p>
              <h2 className="mt-2 font-display text-[1.7rem] font-bold md:text-[2rem]">December, with a little extra polish</h2>
            </div>
            <p className="font-body text-sm text-charcoal/70">Through {DECEMBER_SPECIALS_THROUGH}</p>
          </div>
          <div className="mt-6">
            {decemberSpecials.map((special) => (
              <article key={special.id} className="grid gap-2 border-t border-clay py-5 md:grid-cols-[1fr_auto] md:items-baseline">
                <div>
                  <h3 className="font-nav text-sm uppercase tracking-[0.12em]">{special.title}</h3>
                  <p className="mt-1 font-body text-sm text-charcoal/75">{special.note}</p>
                  <a
                    href={special.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link mt-2"
                    data-track-detail={special.title}
                  >
                    Book this special
                  </a>
                </div>
                <p className="font-body text-base text-charcoal">{special.price}</p>
              </article>
            ))}
            <ReferralReminder />
            <p className="border-t border-clay pt-5 font-body text-sm leading-relaxed text-charcoal/80">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-brick">
                {bridalCrossPromo.title}.{' '}
              </span>
              {bridalCrossPromo.detail}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-terrazzo">
        <div className="mx-auto max-w-[1024px] px-5 py-12 md:px-8 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-sagedeep">Instagram</p>
              <h2 className="mt-2 font-display text-[1.7rem] font-bold md:text-[2rem]">Fresh from both chairs</h2>
            </div>
            <button type="button" onClick={() => goTo('instagram')} className="text-link text-walnut">
              See Instagram
            </button>
          </div>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
            Current posts from @themodmedspa and @styleloungesalon.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <button type="button" onClick={() => goTo('instagram')} className="border-t-4 border-brick bg-linen p-3 text-left">
              <img
                src={assetUrl('photos/team-duo.jpg')}
                alt="Two MOD Medspa providers together"
                className="h-64 w-full object-cover object-top"
              />
              <p className="mt-3 font-nav text-[11px] uppercase tracking-[0.16em] text-brick">
                @themodmedspa
              </p>
            </button>
            <button type="button" onClick={() => goTo('instagram')} className="border-t-4 border-walnut bg-ivory p-3 text-left">
              <img
                src={assetUrl('assets/style-lounge-foiling-stations.jpg')}
                alt="Stylist foiling a guest at The Style Lounge Salon"
                className="h-64 w-full object-cover object-center"
              />
              <p className="mt-3 font-nav text-[11px] uppercase tracking-[0.16em] text-walnut">
                @styleloungesalon
              </p>
            </button>
          </div>
        </div>
      </section>

      <CherryFinancingBand />

      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-brass">Pick a door. We saved you a seat.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <button type="button" onClick={() => startQuiz()} className="border-t-4 border-brick bg-ivory/5 pt-4 text-left">
              <h3 className="font-display text-2xl font-bold">{QUIZ_TITLE}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/80">
                Choose Skin or Hair, then answer a short questionnaire in everyday words. Never a
                medical assessment.
              </p>
            </button>
            <button type="button" onClick={() => goTo('treatment-plans')} className="border-t-4 border-brass bg-ivory/5 pt-4 text-left">
              <h3 className="font-display text-2xl font-bold">Total transformation</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/80">
                See MOD REFINE, MOD RENEW, and MOD TRANSFORM, then book a consultation.
              </p>
            </button>
            <button type="button" onClick={openFullServiceMenu} className="border-t-4 border-cognac bg-ivory/5 pt-4 text-left">
              <h3 className="font-display text-2xl font-bold">Our Full Service Menu</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/80">
                Browse every service from both locations, then book straight from the menu.
              </p>
            </button>
            <button type="button" onClick={() => goTo('products')} className="border-t-4 border-sagedeep bg-ivory/5 pt-4 text-left">
              <h3 className="font-display text-2xl font-bold">Our Products</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/80">
                Professional-grade salon and medical-grade lines, minus the drugstore guesswork.
              </p>
            </button>
            <button type="button" onClick={() => goTo('beauty-edit')} className="border-t-4 border-linen bg-ivory/5 pt-4 text-left">
              <h3 className="font-display text-2xl font-bold">The Beauty Edit</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ivory/80">
                Seasonal notes, team spotlights, and treatment stories from both studios.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
