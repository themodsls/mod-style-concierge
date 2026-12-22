import { useCallback, useState } from 'react'
import { BeforeAfterLightbox } from '../components/BeforeAfterLightbox'
import { PartlineTopperSpotlight } from '../components/PartlineTopperSpotlight'
import { useConcierge } from '../context/ConciergeContext'
import {
  BEFORE_AFTER_DISCLAIMER,
  BEFORE_AFTER_TITLE,
  HAIR_EMPTY_MESSAGE,
  beforeAfterForStudio,
  hairTreatmentFilters,
  skinTreatmentFilters,
  type BeforeAfterStudio,
  type HairTreatment,
  type SkinTreatment,
} from '../data/beforeAfter'

export function BeforeAfterScreen() {
  const { goBack, goHome, goTo } = useConcierge()
  const [studio, setStudio] = useState<BeforeAfterStudio>('skin')
  const [skinTreatment, setSkinTreatment] = useState<'all' | SkinTreatment>('all')
  const [hairTreatment, setHairTreatment] = useState<'all' | HairTreatment>('all')
  const [activeId, setActiveId] = useState<string | null>(null)

  const photos = beforeAfterForStudio(
    studio,
    studio === 'skin' ? skinTreatment : hairTreatment,
  )

  const selectStudio = (next: BeforeAfterStudio) => {
    setStudio(next)
    setSkinTreatment('all')
    setHairTreatment('all')
    setActiveId(null)
  }

  const closeLightbox = useCallback(() => setActiveId(null), [])

  const filters = studio === 'skin' ? skinTreatmentFilters : hairTreatmentFilters
  const selectedFilter = studio === 'skin' ? skinTreatment : hairTreatment

  return (
    <div className="fade-up bg-ivory">
      <section className="border-b-4 border-brick bg-walnut text-ivory">
        <div className="mx-auto max-w-[1180px] px-5 py-6 md:px-8 md:py-8">
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={goBack} className="text-link text-ivory">
              Back
            </button>
            <button type="button" onClick={goHome} className="text-link text-ivory">
              Home
            </button>
          </div>
          <p className="mt-8 font-nav text-[11px] uppercase tracking-[0.2em] text-camel">Gallery</p>
          <h1 className="mt-3 max-w-3xl font-display text-[2.15rem] font-bold leading-[1.1] md:text-[3rem]">
            {BEFORE_AFTER_TITLE}
          </h1>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ivory/85">
            Photographs from real guests of The MOD Medspa and The Style Lounge Salon. Open any
            image for a closer look.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-8 md:px-8 md:py-10">
        <div role="tablist" aria-label="Before and after studios" className="grid grid-cols-2 border-b border-stone">
          <button
            type="button"
            role="tab"
            id="before-after-tab-skin"
            aria-selected={studio === 'skin'}
            aria-controls="before-after-panel"
            onClick={() => selectStudio('skin')}
            className={`px-3 py-4 text-left sm:px-5 ${
              studio === 'skin' ? 'border-b-4 border-brick text-charcoal' : 'text-charcoal/50'
            }`}
          >
            <span className="block font-nav text-[11px] uppercase tracking-[0.16em]">Skin</span>
            <span className="mt-1 block font-display text-[1.15rem] font-bold leading-tight sm:text-[1.45rem]">
              The MOD Medspa
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="before-after-tab-hair"
            aria-selected={studio === 'hair'}
            aria-controls="before-after-panel"
            onClick={() => selectStudio('hair')}
            className={`px-3 py-4 text-left sm:px-5 ${
              studio === 'hair' ? 'border-b-4 border-walnut text-charcoal' : 'text-charcoal/50'
            }`}
          >
            <span className="block font-nav text-[11px] uppercase tracking-[0.16em]">Hair</span>
            <span className="mt-1 block font-display text-[1.15rem] font-bold leading-tight sm:text-[1.45rem]">
              The Style Lounge Salon
            </span>
          </button>
        </div>

        <div
          role="tabpanel"
          id="before-after-panel"
          aria-labelledby={studio === 'skin' ? 'before-after-tab-skin' : 'before-after-tab-hair'}
          className="pt-6"
        >
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1"
            role="toolbar"
            aria-label={studio === 'skin' ? 'Filter skin treatments' : 'Filter hair services'}
          >
            {filters.map((item) => {
              const selected = selectedFilter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    if (studio === 'skin') setSkinTreatment(item.id as 'all' | SkinTreatment)
                    else setHairTreatment(item.id as 'all' | HairTreatment)
                    setActiveId(null)
                  }}
                  className={`tap shrink-0 border px-3 font-nav text-[11px] uppercase tracking-[0.14em] ${
                    selected
                      ? studio === 'skin'
                        ? 'border-brick bg-brick text-ivory'
                        : 'border-walnut bg-walnut text-ivory'
                      : 'border-stone bg-ivory text-charcoal/75'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {studio === 'hair' && (
            <div className="mt-6">
              <PartlineTopperSpotlight tone="gallery" />
            </div>
          )}

          {photos.length > 0 ? (
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {photos.map((photo, index) => (
                <li key={photo.id}>
                  <button
                    type="button"
                    id={`before-after-${photo.id}`}
                    onClick={() => setActiveId(photo.id)}
                    className="group w-full text-left"
                  >
                    <span className="block aspect-square overflow-hidden border border-stone bg-ivory shadow-sm">
                      <img
                        src={photo.image}
                        alt=""
                        loading={index < 4 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="mt-3 block font-display text-[1.05rem] font-bold leading-snug text-charcoal group-hover:text-brick sm:text-[1.2rem]">
                      {photo.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 border-t-4 border-walnut bg-terrazzo px-6 py-14 text-center sm:px-10 sm:py-16">
              <p className="font-nav text-[11px] uppercase tracking-[0.18em] text-sagedeep">
                The Style Lounge Salon
              </p>
              <h2 className="mt-3 font-display text-[1.85rem] font-bold leading-tight md:text-[2.25rem]">
                Hair
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-charcoal/85">
                {HAIR_EMPTY_MESSAGE}
              </p>
              <button type="button" onClick={() => goTo('style-lounge')} className="btn-book-teal mt-6">
                Browse Style Lounge services
              </button>
            </div>
          )}

          <p className="mt-10 text-center font-body text-sm text-charcoal/60">{BEFORE_AFTER_DISCLAIMER}</p>
        </div>
      </section>

      <BeforeAfterLightbox
        photos={photos}
        activeId={activeId}
        onClose={closeLightbox}
        onSelect={setActiveId}
      />
    </div>
  )
}
