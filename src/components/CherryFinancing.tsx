import { CHERRY_COMPLIANCE, CHERRY_FINANCING } from '../data/brands'
import type { BrandId } from '../types'

export function CherryFinancingBand() {
  return (
    <section className="border-y-4 border-ochre bg-ochre/25">
      <div className="mx-auto max-w-[1180px] px-5 py-12 md:px-8 md:py-16">
        <p className="eyebrow">Payment flexibility</p>
        <h2 className="mt-3 max-w-3xl font-display text-[1.9rem] leading-tight md:text-[2.35rem]">
          Flexible monthly payments with Cherry
        </h2>
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-charcoal/85">
          Split your visit into smaller monthly payments with Cherry Financing, with 0% APR plans
          available for qualifying guests. Check your options in minutes and apply for the studio
          you are visiting.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={CHERRY_FINANCING.mod}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-book"
          >
            Apply for The MOD Medspa
          </a>
          <a
            href={CHERRY_FINANCING['style-lounge']}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-book-teal"
          >
            Apply for The Style Lounge
          </a>
        </div>
        <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-charcoal/70">
          {CHERRY_COMPLIANCE}
        </p>
      </div>
    </section>
  )
}

export function CherryFinancingNote({ brand }: { brand: BrandId }) {
  const label =
    brand === 'mod' ? 'Apply for The MOD Medspa' : 'Apply for The Style Lounge'

  return (
    <section className={`border-y-4 ${brand === 'mod' ? 'border-terracotta bg-blush' : 'border-teal bg-palemint'}`}>
      <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-8 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Payment flexibility</p>
          <p className="mt-2 font-body text-base leading-relaxed text-charcoal/85">
            Looking for payment flexibility? Split your visit into smaller monthly payments with
            Cherry Financing, with 0% APR plans available for qualifying guests.
          </p>
          <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/70">{CHERRY_COMPLIANCE}</p>
        </div>
        <a
          href={CHERRY_FINANCING[brand]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link shrink-0"
        >
          {label}
        </a>
      </div>
    </section>
  )
}
