import { useMemo, useState } from 'react'
import { brands } from '../data/brands'
import { PERK_REDEMPTION, spinPerksFor } from '../data/perks'
import { ReferralReminder } from './ReferralReminder'
import { useConcierge } from '../context/ConciergeContext'
import type { BrandId } from '../types'

const SIZE = 340
const RADIUS = 158
const CENTER = SIZE / 2

const SLICE_COLORS: Record<BrandId, [string, string]> = {
  mod: ['#a3492f', '#7d3824'],
  'style-lounge': ['#4a2e1f', '#6b4530'],
}

function polar(angle: number, radius: number) {
  const rad = ((angle - 90) * Math.PI) / 180
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  }
}

function slicePath(index: number, total: number) {
  const start = (index * 360) / total
  const end = ((index + 1) * 360) / total
  const a = polar(start, RADIUS)
  const b = polar(end, RADIUS)
  const largeArc = end - start > 180 ? 1 : 0
  return `M ${CENTER} ${CENTER} L ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${b.x} ${b.y} Z`
}

function wrapWheelLabel(label: string) {
  const words = label.split(' ')
  if (label.length <= 12 || words.length === 1) return [label]
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (current && next.length > 12) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

export function SpinWheel({ brand }: { brand: BrandId }) {
  const { spunPerks, setSpunPerk, openQr } = useConcierge()
  const perks = spinPerksFor(brand)
  const spunPerk = spunPerks[brand] ?? null
  const hasSpun = Boolean(spunPerk)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const slice = 360 / perks.length
  const colors = SLICE_COLORS[brand]
  const locationName = brands[brand].name
  const shortName = brands[brand].shortName

  const labels = useMemo(
    () =>
      perks.map((perk, index) => {
        const angle = index * slice + slice / 2
        const point = polar(angle, perks.length === 4 ? 92 : 96)
        const flip = angle > 90 && angle < 270
        return {
          perk,
          angle,
          point,
          textAngle: flip ? angle + 180 : angle,
          lines: wrapWheelLabel(perk.wheelLabel),
        }
      }),
    [perks, slice],
  )

  const spin = () => {
    if (hasSpun || spinning) return
    const winner = Math.floor(Math.random() * perks.length)
    const extra = 5 * 360
    const target = extra + (360 - (winner * slice + slice / 2))
    setSpinning(true)
    setRotation((current) => current + target)
    window.setTimeout(() => {
      setSpunPerk(perks[winner])
      setSpinning(false)
    }, 4600)
  }

  return (
    <section className="border-t border-blush pt-8">
      <p className="eyebrow">{locationName} perk</p>
      <h2 className="mt-2 font-display text-[1.7rem] text-charcoal md:text-[2rem]">
        Spin the {shortName} Wheel
      </h2>
      <p className="mt-2 max-w-2xl font-body text-sm text-charcoal/80">
        One spin per wheel, per guest. This {shortName} wheel has {perks.length} prizes.
      </p>

      <div className="mt-5 flex flex-col items-center gap-6 lg:flex-row lg:items-start">
        <div className="relative">
          <div className="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-charcoal" />
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="wheel-spin max-w-full"
            style={{ transform: `rotate(${rotation}deg)` }}
            role="img"
            aria-label={`${locationName} prize wheel with ${perks.length} prizes`}
          >
            {perks.map((perk, index) => (
              <path
                key={perk.id}
                d={slicePath(index, perks.length)}
                fill={colors[index % 2]}
                stroke="#faf8f5"
                strokeWidth="2"
              />
            ))}
            {labels.map(({ perk, point, textAngle, lines }) => (
              <text
                key={`${perk.id}-label`}
                x={point.x}
                y={point.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#faf8f5"
                fontSize={perks.length === 4 ? '13' : '12'}
                fontFamily="Josefin Sans, sans-serif"
                transform={`rotate(${textAngle} ${point.x} ${point.y})`}
              >
                {lines.map((line, lineIndex) => (
                  <tspan
                    key={`${perk.id}-${line}`}
                    x={point.x}
                    dy={lineIndex === 0 ? `${-((lines.length - 1) * 0.55)}em` : '1.15em'}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            ))}
            <circle cx={CENTER} cy={CENTER} r="28" fill="#1e1d1b" />
            <text
              x={CENTER}
              y={CENTER}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#faf8f5"
              fontSize="11"
              fontFamily="Josefin Sans, sans-serif"
            >
              SPIN
            </text>
          </svg>
        </div>

        <div className="w-full max-w-md">
          <ul className="mb-4 space-y-1 font-body text-sm text-charcoal/80">
            {perks.map((perk) => (
              <li key={`${perk.id}-list`}>{perk.title}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={spin}
            disabled={hasSpun || spinning}
            className={`${brand === 'mod' ? 'btn-book' : 'btn-book-teal'} w-full disabled:opacity-50`}
          >
            {spinning ? 'Spinning…' : hasSpun ? 'Perk unlocked' : 'Spin the wheel'}
          </button>

          {spunPerk && (
            <div className="fade-up mt-4 border-t border-blush pt-4">
              <p className="eyebrow">{brands[spunPerk.brand].shortName}</p>
              <h3 className="mt-3 font-display text-3xl text-charcoal">{spunPerk.title}</h3>
              <p className="mt-2 font-body text-charcoal">{spunPerk.detail}</p>
              <p className="mt-3 font-nav text-xs uppercase tracking-[0.12em] text-taupe">
                {PERK_REDEMPTION}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a
                  href={brands[spunPerk.brand].bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={spunPerk.brand === 'mod' ? 'btn-book' : 'btn-book-teal'}
                  data-track-detail={spunPerk.title}
                >
                  Book on Phorest
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openQr(
                      `Book ${brands[spunPerk.brand].shortName}`,
                      brands[spunPerk.brand].bookingUrl,
                    )
                  }
                  className="text-link"
                >
                  Scan QR on Phone
                </button>
              </div>
              <ReferralReminder />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
