import { getService } from '../data/services'
import type { QuizAnswers, Service } from '../types'

export interface GuidedMatch {
  service: Service
  plainName: string
  why: string
}

interface MatchSeed {
  id: string
  plainName: string
  why: string
}

const SKIN_GOAL_MATCHES: Record<string, MatchSeed[]> = {
  'fine-lines': [
    {
      id: 'mod-tox',
      plainName: 'Neurotoxin (wrinkle relaxer)',
      why: 'Listed to soften the look of expression lines such as forehead lines, frown lines, and crow’s feet.',
    },
    {
      id: 'mod-skinpen',
      plainName: 'SkinPen Microneedling',
      why: 'Described as supporting smoother texture and a refreshed look.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A calm first step if you want someone to explain wrinkle-relaxer and skin options in person.',
    },
  ],
  'glow-texture': [
    {
      id: 'mod-dermaplane',
      plainName: 'Dermaplaning Facial',
      why: 'Gentle exfoliation that removes dead skin cells and peach fuzz, leaving skin brighter and smoother.',
    },
    {
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin.',
    },
    {
      id: 'mod-geneo',
      plainName: 'Geneo Facial',
      why: 'A 3-in-1 facial with gentle exfoliation, oxygenation, and a relaxing finish.',
    },
  ],
  filler: [
    {
      id: 'mod-filler',
      plainName: 'Cheek or lip filler',
      why: 'Dermal filler is listed for cheeks and lips and is described as tailored for natural-looking results.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A good first conversation if you want to ask whether cheek or lip filler fits what you have in mind.',
    },
  ],
  'brows-lashes': [
    {
      id: 'mod-brow-lam-tint',
      plainName: 'Brow Lamination, Wax & Tint',
      why: 'Defined brows with a finished, wake-up-ready look.',
    },
    {
      id: 'mod-lash-lift',
      plainName: 'Lash Lift',
      why: 'Curls and lifts natural lashes for a more open look with less daily makeup.',
    },
    {
      id: 'mod-brow-lam',
      plainName: 'Brow Lamination',
      why: 'Fuller, more uniform brows that stay in place.',
    },
  ],
  laser: [
    {
      id: 'mod-bbl-young',
      plainName: 'Forever Young BBL',
      why: 'This light treatment is listed for the look of age spots, freckles, and other visible signs of aging.',
    },
    {
      id: 'mod-skinpen',
      plainName: 'SkinPen Microneedling',
      why: 'Described as supporting smoother texture and a refreshed look.',
    },
    {
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin.',
    },
  ],
}

const HAIR_GOAL_MATCHES: Record<string, MatchSeed[]> = {
  color: [
    {
      id: 'sl-full-dimensional',
      plainName: 'Full Dimensional Color',
      why: 'Highlights and/or lowlights throughout for dimensional color.',
    },
    {
      id: 'sl-blonding',
      plainName: 'Global Blonding Color',
      why: 'All-over bleach and tone for smooth, even blonde.',
    },
    {
      id: 'sl-partial-dimensional',
      plainName: 'Partial Dimensional Color',
      why: 'Dimension on the crown, top, and sides when you want a softer color update.',
    },
  ],
  cut: [
    {
      id: 'sl-signature-cut',
      plainName: 'Signature Haircut',
      why: 'A tailored cut with consultation, shampoo massage, and styling.',
    },
    {
      id: 'sl-luxe-cut',
      plainName: 'Luxe Haircut',
      why: 'Everything in the Signature Haircut plus a Kérastase Fusio Treatment.',
    },
    {
      id: 'sl-blowout',
      plainName: 'Blowout',
      why: 'A shampoo and custom style when you want polished hair without a cut.',
    },
  ],
  extensions: [
    {
      id: 'sl-handtied',
      plainName: 'Hand-Tied Extensions',
      why: 'Listed for fullness and movement. Pricing is shared during a consultation.',
    },
    {
      id: 'sl-tapein',
      plainName: 'Tape-In Extensions',
      why: 'Another extension option on the Style Lounge menu for added length or fullness.',
    },
    {
      id: 'sl-ktip',
      plainName: 'K-Tip Extensions',
      why: 'Keratin-bonded individual extensions for natural-looking volume and length.',
    },
  ],
  treatment: [
    {
      id: 'sl-premiere',
      plainName: 'Kérastase Première Treatment',
      why: 'Described as clarifying and strengthening care for healthy, shiny, smooth, strong hair.',
    },
    {
      id: 'sl-luxe-cut',
      plainName: 'Luxe Haircut',
      why: 'A haircut that includes a Kérastase Fusio Treatment for deeply nourished hair.',
    },
    {
      id: 'sl-fusio',
      plainName: 'Kérastase Custom Fusio Treatment',
      why: 'A custom add-on to any haircut or color for a nourishing boost.',
    },
  ],
  bridal: [
    {
      id: 'sl-bridal-event',
      plainName: 'Bridal Event Style',
      why: 'The bridal menu includes hair styling for the wedding day.',
    },
    {
      id: 'sl-event-style',
      plainName: 'Event Style',
      why: 'Hair styling for photos, parties, and other celebrations.',
    },
    {
      id: 'sl-event-blowout',
      plainName: 'Event Blowout',
      why: 'A special-occasion blowout with a finished, lasting style.',
    },
  ],
}

const SKIN_QUICK_IDS = new Set([
  'mod-dermaplane',
  'mod-dermaplane-express',
  'mod-peel-light',
  'mod-geneo-express',
  'mod-brow-lam',
  'mod-lash-lift',
  'mod-tox',
])

const SKIN_LOW_DOWNTIME_IDS = new Set([
  'mod-tox',
  'mod-filler',
  'mod-dermaplane',
  'mod-dermaplane-express',
  'mod-geneo',
  'mod-geneo-express',
  'mod-peel-light',
  'mod-brow-lam',
  'mod-brow-lam-tint',
  'mod-lash-lift',
  'mod-consult',
])

const HAIR_QUICK_IDS = new Set([
  'sl-blowout',
  'sl-express-cut',
  'sl-express-root',
  'sl-premiere',
  'sl-event-blowout',
])

function resolve(seed: MatchSeed): GuidedMatch | null {
  const service = getService(seed.id)
  if (!service) return null
  return { service, plainName: seed.plainName, why: seed.why }
}

function collect(seeds: MatchSeed[], brand: Service['brand']): GuidedMatch[] {
  const matches: GuidedMatch[] = []
  const seen = new Set<string>()
  for (const seed of seeds) {
    if (seen.has(seed.id)) continue
    const match = resolve(seed)
    if (!match || match.service.brand !== brand) continue
    seen.add(seed.id)
    matches.push(match)
  }
  return matches
}

function recommendSkin(answers: QuizAnswers): GuidedMatch[] {
  const seeds = [...(SKIN_GOAL_MATCHES[answers['skin-goal']] ?? SKIN_GOAL_MATCHES['glow-texture'])]

  if (answers['skin-downtime'] === 'no-downtime' && answers['skin-goal'] === 'glow-texture') {
    seeds.unshift(
      {
        id: 'mod-dermaplane',
        plainName: 'Dermaplaning Facial',
        why: 'A skin-smoothing facial described as leaving skin brighter and smoother, with a polished finish.',
      },
      {
        id: 'mod-peel-light',
        plainName: 'Light Chemical Peel',
        why: 'The gentlest peel on the menu, described as a quick refresh with no downtime.',
      },
    )
  }

  if (answers['skin-downtime'] === 'some-downtime' && answers['skin-goal'] === 'glow-texture') {
    seeds.unshift({
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin. Mild to moderate peeling usually starts a few days after.',
    })
  }

  if (answers['skin-start'] === 'quick' && answers['skin-goal'] === 'glow-texture') {
    seeds.unshift({
      id: 'mod-dermaplane-express',
      plainName: 'Express Dermaplane Facial',
      why: 'A quicker dermaplane visit for instant smoothness and glow.',
    })
  }

  if (
    answers['skin-experience'] === 'first-time' ||
    answers['skin-downtime'] === 'talk-first' ||
    answers['skin-start'] === 'talk-first'
  ) {
    seeds.unshift({
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A one-on-one visit to talk through your goals and leave with a personalized plan.',
    })
  }

  const matches = collect(seeds, 'mod')

  if (answers['skin-downtime'] === 'no-downtime') {
    matches.sort(
      (a, b) => Number(SKIN_LOW_DOWNTIME_IDS.has(b.service.id)) - Number(SKIN_LOW_DOWNTIME_IDS.has(a.service.id)),
    )
  }

  if (answers['skin-start'] === 'quick') {
    matches.sort((a, b) => Number(SKIN_QUICK_IDS.has(b.service.id)) - Number(SKIN_QUICK_IDS.has(a.service.id)))
  }

  if (
    answers['skin-experience'] === 'first-time' ||
    answers['skin-downtime'] === 'talk-first' ||
    answers['skin-start'] === 'talk-first'
  ) {
    matches.sort((a, b) => Number(b.service.id === 'mod-consult') - Number(a.service.id === 'mod-consult'))
  }

  return matches.slice(0, 3)
}

function recommendHair(answers: QuizAnswers): GuidedMatch[] {
  const seeds = [...(HAIR_GOAL_MATCHES[answers['hair-goal']] ?? HAIR_GOAL_MATCHES.cut)]

  if (answers['hair-goal'] === 'color' && answers['hair-maintenance'] === 'regular') {
    seeds.unshift({
      id: 'sl-maintenance-dimension',
      plainName: 'Maintenance Dimension Color',
      why: 'Refresh existing highlights between fuller color appointments.',
    })
  }

  if (answers['hair-goal'] === 'color' && answers['hair-finish'] === 'bold') {
    seeds.unshift({
      id: 'sl-transformational',
      plainName: 'Transformational Color',
      why: 'Multiple tones with foils or balayage for a bold transformation.',
    })
  }

  if (answers['hair-goal'] === 'color' && answers['hair-finish'] === 'natural') {
    seeds.unshift({
      id: 'sl-partial-dimensional',
      plainName: 'Partial Dimensional Color',
      why: 'Dimension on the crown, top, and sides for a softer, wearable update.',
    })
  }

  if (answers['hair-goal'] === 'cut' && answers['hair-finish'] === 'polished') {
    seeds.unshift({
      id: 'sl-blowout',
      plainName: 'Blowout',
      why: 'VIP shampoo massage and a custom style for polished, camera-ready hair.',
    })
  }

  if (answers['hair-maintenance'] === 'occasion' && answers['hair-goal'] !== 'bridal') {
    seeds.unshift({
      id: 'sl-event-style',
      plainName: 'Event Style',
      why: 'Polished event styling for celebrations, photos, and special nights.',
    })
  }

  if (answers['hair-start'] === 'quick' && answers['hair-goal'] === 'color') {
    seeds.unshift({
      id: 'sl-express-root',
      plainName: 'Express Root Refresh',
      why: 'A quicker touch-up along the part line and hairline.',
    })
  }

  if (answers['hair-start'] === 'consult' || answers['hair-goal'] === 'extensions') {
    if (answers['hair-goal'] === 'extensions') {
      seeds.unshift({
        id: 'sl-handtied',
        plainName: 'Hand-Tied Extensions',
        why: 'Listed for fullness and movement. Pricing is shared during a consultation. Call (507) 437-9333 for a free extension consultation.',
      })
    }
  }

  const matches = collect(seeds, 'style-lounge')

  if (answers['hair-start'] === 'quick') {
    matches.sort((a, b) => Number(HAIR_QUICK_IDS.has(b.service.id)) - Number(HAIR_QUICK_IDS.has(a.service.id)))
  }

  return matches.slice(0, 3)
}

export function recommendGuide(answers: QuizAnswers): GuidedMatch[] {
  if (answers.path === 'hair') return recommendHair(answers)
  return recommendSkin(answers)
}

export function recommendServices(answers: QuizAnswers): Service[] {
  return recommendGuide(answers).map((match) => match.service)
}
