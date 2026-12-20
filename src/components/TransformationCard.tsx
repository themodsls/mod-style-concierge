import { TREATMENT_PLANS_TITLE } from '../data/treatmentPlans'

export function TransformationCard({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="mt-3 w-full bg-brick px-4 py-3 text-left text-white sm:mt-3 sm:px-7 sm:py-4"
    >
      <span className="font-nav text-[10px] uppercase tracking-[0.18em] text-brass sm:text-[11px]">
        Treatment Plans
      </span>
      <span className="mt-2 block font-display text-[1.35rem] font-bold leading-tight text-white sm:text-[1.85rem] md:text-[2.15rem]">
        {TREATMENT_PLANS_TITLE}
      </span>
      <span className="mt-2 inline-flex font-nav text-[10px] uppercase tracking-[0.16em] text-white sm:text-[11px]">
        View the 3 plans
      </span>
    </button>
  )
}
