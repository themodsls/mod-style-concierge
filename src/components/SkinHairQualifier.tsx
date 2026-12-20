import { assetUrl } from '../lib/assets'

export function SkinHairQualifier({
  onChoose,
  selected,
}: {
  onChoose: (path: 'skin' | 'hair') => void
  selected?: string
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <button
        type="button"
        onClick={() => onChoose('skin')}
        className={`border px-5 py-6 text-left md:px-7 md:py-8 ${
          selected === 'skin' ? 'border-charcoal bg-white' : 'border-blush bg-white'
        }`}
      >
        <img src={assetUrl('logos/mod-logo.svg')} alt="" className="h-7 w-auto" />
        <span className="mt-5 block font-display text-[2rem] font-bold leading-none text-charcoal md:text-[2.4rem]">
          Skin
        </span>
        <span className="mt-3 block font-body text-base leading-relaxed text-charcoal/80">
          The MOD Medspa — injectables, facials, laser, brows, and lashes
        </span>
        <span className="mt-5 inline-flex font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">
          Choose Skin
        </span>
      </button>
      <button
        type="button"
        onClick={() => onChoose('hair')}
        className={`border px-5 py-6 text-left md:px-7 md:py-8 ${
          selected === 'hair' ? 'border-charcoal bg-white' : 'border-blush bg-ivory'
        }`}
      >
        <img
          src={assetUrl('logos/style-lounge-logo-dark.svg')}
          alt=""
          className="h-10 w-auto"
        />
        <span className="mt-4 block font-display text-[2rem] font-bold leading-none text-charcoal md:text-[2.4rem]">
          Hair
        </span>
        <span className="mt-3 block font-body text-base leading-relaxed text-charcoal/80">
          The Style Lounge Salon — color, cuts, extensions, treatments, and event styling
        </span>
        <span className="mt-5 inline-flex font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">
          Choose Hair
        </span>
      </button>
    </div>
  )
}
