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
  volume: [
    {
      id: 'mod-filler',
      plainName: 'Cheek or lip filler',
      why: 'Dermal filler is listed for cheeks and lips and is described as restoring volume for natural-looking results.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A good first conversation if you want to ask whether cheek or lip filler fits what you have in mind.',
    },
  ],
  'unwanted-hair': [
    {
      id: 'mod-bbl-bare',
      plainName: 'Forever Bare BBL',
      why: 'Light-based hair reduction listed to slow hair growth and make body hair finer over time.',
    },
    {
      id: 'mod-waxing',
      plainName: 'Face & Body Waxing',
      why: 'The waxing menu includes face and body areas for smooth, hair-free skin for several weeks.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A calm first step if you want help choosing between laser hair removal and waxing.',
    },
  ],
  lashes: [
    {
      id: 'mod-lash-lift',
      plainName: 'Lash Lift',
      why: 'Curls and lifts natural lashes for a more open look with less daily makeup.',
    },
    {
      id: 'mod-lash-tint',
      plainName: 'Lash Tint',
      why: 'Darkens natural lashes for more definition with less daily makeup.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A first visit if you want to talk through lash lift and tint before booking.',
    },
  ],
  brows: [
    {
      id: 'mod-brow-lam-tint',
      plainName: 'Brow Lamination, Wax & Tint',
      why: 'Lamination plus wax and tint for defined brows with a finished, wake-up-ready look.',
    },
    {
      id: 'mod-wax-brows',
      plainName: 'Eyebrow Wax',
      why: 'Clean, defined brows with smooth, hair-free skin.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A first conversation if you want help choosing a brow service for gray coverage or darker color.',
    },
  ],
  'acne-scars': [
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
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A one-on-one visit to talk through texture goals and leave with a personalized plan.',
    },
  ],
  acne: [
    {
      id: 'mod-bbl-clear',
      plainName: 'Forever Clear BBL',
      why: 'BroadBand Light treatment listed to target acne.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A calm first step if you want someone to talk through acne-focused options on the menu.',
    },
  ],
  pigmentation: [
    {
      id: 'mod-bbl-young',
      plainName: 'Forever Young BBL',
      why: 'This light treatment is listed for the look of age spots, freckles, small vessels, and other visible signs of aging.',
    },
    {
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A one-on-one visit to talk through dark spots, uneven tone, or visible redness.',
    },
  ],
  brighten: [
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
  weight: [
    {
      id: 'mod-weight-loss',
      plainName: 'Medical Weight Loss Program',
      why: 'The wellness menu includes this physician-backed program, which begins with a consultation. This is not a promise of individual results.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'You can also book through The MOD Medspa on Phorest and ask the team how to begin a weight-management conversation.',
    },
  ],
  consult: [
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'Meet one-on-one with a skin expert to talk through your glow goals and leave with a personalized plan. The consultation value can be applied toward your first service.',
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
      id: 'sl-extension-consult',
      plainName: 'Extension Consultation',
      why: 'Full extension installs start with a consultation. Guests can book Extension Consultation online.',
    },
    {
      id: 'sl-tinsel',
      plainName: 'Hair Tinsel',
      why: 'Hair Tinsel can be booked online when you want a little sparkle without a full extension install.',
    },
    {
      id: 'sl-handtied',
      plainName: 'Hand-Tied Extensions',
      why: 'Listed for fullness and movement. Pricing is shared during a consultation, and installs start there.',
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
  'mod-lash-tint',
  'mod-wax-brows',
  'mod-waxing',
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
  'mod-lash-tint',
  'mod-wax-brows',
  'mod-waxing',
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
  if (answers['skin-goal'] === 'consult') {
    return collect(SKIN_GOAL_MATCHES.consult, 'mod')
  }

  const seeds = [...(SKIN_GOAL_MATCHES[answers['skin-goal']] ?? SKIN_GOAL_MATCHES.brighten)]

  if (answers['skin-downtime'] === 'no-downtime' && answers['skin-goal'] === 'brighten') {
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

  if (answers['skin-downtime'] === 'some-downtime' && answers['skin-goal'] === 'brighten') {
    seeds.unshift({
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin. Mild to moderate peeling usually starts a few days after.',
    })
  }

  if (answers['skin-start'] === 'quick' && answers['skin-goal'] === 'brighten') {
    seeds.unshift({
      id: 'mod-dermaplane-express',
      plainName: 'Express Dermaplane Facial',
      why: 'A quicker dermaplane visit for instant smoothness and glow.',
    })
  }

  if (answers['skin-start'] === 'quick' && answers['skin-goal'] === 'unwanted-hair') {
    seeds.unshift({
      id: 'mod-waxing',
      plainName: 'Face & Body Waxing',
      why: 'A quicker hair-removal visit for face or body areas on the waxing menu.',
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
        id: 'sl-extension-consult',
        plainName: 'Extension Consultation',
        why: 'Full extension installs start with a consultation. Book Extension Consultation online, or call (507) 437-9333.',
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
