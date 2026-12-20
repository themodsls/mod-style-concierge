import { assetUrl } from '../lib/assets'

export function SkinHairQualifier({
  onChoose,
  selected,
}: {
  onChoose: (path: 'skin' | 'hair') => void
  selected?: string
}) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      <button
        type="button"
        onClick={() => onChoose('skin')}
        className={`border px-3 py-4 text-left sm:px-5 sm:py-6 md:px-7 md:py-8 ${
          selected === 'skin' ? 'border-charcoal bg-white' : 'border-blush bg-white'
        }`}
      >
        <img src={assetUrl('logos/mod-logo.svg')} alt="" className="h-5 w-auto sm:h-7" />
        <span className="mt-3 block font-display text-[1.7rem] font-bold leading-none text-charcoal sm:mt-5 sm:text-[2rem] md:text-[2.4rem]">
          Skin
        </span>
        <span className="mt-2 block font-body text-xs leading-relaxed text-charcoal/80 sm:hidden">
          The MOD Medspa
        </span>
        <span className="mt-3 hidden font-body text-base leading-relaxed text-charcoal/80 sm:block">
          The MOD Medspa — injectables, facials, laser, brows, and lashes
        </span>
        <span className="mt-3 inline-flex font-nav text-[10px] uppercase tracking-[0.16em] text-taupe sm:mt-5 sm:text-[11px]">
          Choose Skin
        </span>
      </button>
      <button
        type="button"
        onClick={() => onChoose('hair')}
        className={`border px-3 py-4 text-left sm:px-5 sm:py-6 md:px-7 md:py-8 ${
          selected === 'hair' ? 'border-charcoal bg-white' : 'border-blush bg-ivory'
        }`}
      >
        <img
          src={assetUrl('logos/style-lounge-logo-dark.svg')}
          alt=""
          className="h-7 w-auto sm:h-10"
        />
        <span className="mt-2 block font-display text-[1.7rem] font-bold leading-none text-charcoal sm:mt-4 sm:text-[2rem] md:text-[2.4rem]">
          Hair
        </span>
        <span className="mt-2 block font-body text-xs leading-relaxed text-charcoal/80 sm:hidden">
          The Style Lounge Salon
        </span>
        <span className="mt-3 hidden font-body text-base leading-relaxed text-charcoal/80 sm:block">
          The Style Lounge Salon — color, cuts, extensions, treatments, and event styling
        </span>
        <span className="mt-3 inline-flex font-nav text-[10px] uppercase tracking-[0.16em] text-taupe sm:mt-5 sm:text-[11px]">
          Choose Hair
        </span>
      </button>
    </div>
  )
}
