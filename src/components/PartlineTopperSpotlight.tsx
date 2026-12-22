import { useConcierge } from '../context/ConciergeContext'
import {
  PARTLINE_TOPPER_SERVICE_ID,
  PARTLINE_TOPPER_SPOTLIGHT_LABEL,
  PARTLINE_TOPPER_SUBTITLE,
  PARTLINE_TOPPER_TITLE,
  partlineTopperPhotos,
} from '../data/partlineToppers'

export function PartlineTopperSpotlight({
  tone = 'salon',
}: {
  tone?: 'salon' | 'gallery'
}) {
  const { openService } = useConcierge()
  const photo = partlineTopperPhotos[0]

  return (
    <article
      className={`overflow-hidden border-t-4 border-walnut ${
        tone === 'gallery' ? 'bg-terrazzo' : 'bg-ivory'
      }`}
    >
      <div className="grid md:grid-cols-[0.92fr_1.08fr]">
        <button
          type="button"
          onClick={() => openService(PARTLINE_TOPPER_SERVICE_ID)}
          className="block text-left"
        >
          <span className="block aspect-square overflow-hidden bg-stone md:aspect-auto md:h-full md:min-h-[280px]">
            <img
              src={photo.image}
              alt={photo.title}
              className="h-full w-full object-cover"
            />
          </span>
        </button>
        <div className="flex flex-col justify-center px-5 py-8 md:px-8 md:py-10">
          <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-sagedeep">
            {PARTLINE_TOPPER_SPOTLIGHT_LABEL}
          </p>
          <h2 className="mt-3 font-display text-[1.7rem] font-bold leading-tight text-slcharcoal md:text-[2.15rem]">
            {PARTLINE_TOPPER_TITLE}
          </h2>
          <p className="mt-3 max-w-xl font-body text-base italic leading-relaxed text-slcharcoal/85">
            {PARTLINE_TOPPER_SUBTITLE}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openService(PARTLINE_TOPPER_SERVICE_ID)}
              className="btn-book-teal"
            >
              Explore the toppers
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
