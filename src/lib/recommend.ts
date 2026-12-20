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

const CONCERN_MATCHES: Record<string, MatchSeed[]> = {
  pigmentation: [
    {
      id: 'mod-bbl-young',
      plainName: 'Forever Young BBL',
      why: 'This light treatment is listed for the look of age spots, freckles, and other visible signs of aging, including sun-related spots.',
    },
    {
      id: 'mod-vipeel',
      plainName: 'VI Peel',
      why: 'A medical-grade peel described for smoother, brighter, more even-looking skin.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A one-on-one visit to talk through dark spots, uneven tone, or sun damage and leave with a personalized plan.',
    },
  ],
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
  'puffy-eyes': [
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'The current menu does not list a dedicated treatment for puffy or tired-looking eyes. A consultation is the place to talk through what may fit.',
    },
  ],
  'facial-hair': [
    {
      id: 'mod-waxing',
      plainName: 'Face & Body Waxing',
      why: 'The waxing menu includes facial areas such as lip, chin, cheeks, and full face.',
    },
    {
      id: 'mod-dermaplane',
      plainName: 'Dermaplaning Facial',
      why: 'This facial removes peach fuzz along with dead skin cells. It is a skin-smoothing service, not a wax.',
    },
    {
      id: 'sl-lip-wax',
      plainName: 'Lip Wax',
      why: 'A Style Lounge facial wax for the lip area.',
    },
  ],
  'thinning-lips': [
    {
      id: 'mod-filler',
      plainName: 'Lip filler',
      why: 'Dermal filler is listed for lips and is described as tailored for natural-looking results.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A good first conversation if you want to ask whether lip filler fits what you have in mind.',
    },
  ],
  'weight-gain': [
    {
      id: 'mod-weight-loss',
      plainName: 'Medical Weight Loss Program',
      why: 'The wellness menu includes this physician-backed program, which begins with a consultation. This is not a promise of individual results.',
    },
  ],
  'cheek-volume': [
    {
      id: 'mod-filler',
      plainName: 'Cheek filler',
      why: 'Dermal filler is listed for cheeks and is described as restoring volume for natural-looking results.',
    },
    {
      id: 'mod-consult',
      plainName: 'Skincare Consultation',
      why: 'A first visit if you want to talk through cheek filler before booking the service itself.',
    },
  ],
  'body-waxing': [
    {
      id: 'mod-waxing',
      plainName: 'Face & Body Waxing',
      why: 'Body areas on the menu include underarms, arms, legs, bikini, back, and more.',
    },
  ],
  'gray-color': [
    {
      id: 'sl-root-refresh',
      plainName: 'Root Refresh Color',
      why: 'Listed to blend regrowth and cover grays between color appointments.',
    },
    {
      id: 'sl-global-color',
      plainName: 'Global Color',
      why: 'All-over, single-shade color from roots to ends when you want a fuller refresh.',
    },
  ],
  'length-fullness': [
    {
      id: 'sl-handtied',
      plainName: 'Hand-Tied Extensions',
      why: 'Listed for fullness and movement. Pricing is shared during a consultation.',
    },
    {
      id: 'sl-toppers',
      plainName: 'Hair Toppers Consultation',
      why: 'A consultation to ask the Style Lounge team about hair toppers. Details and pricing are shared then.',
    },
    {
      id: 'sl-tapein',
      plainName: 'Tape-In Extensions',
      why: 'Another extension option on the Style Lounge menu for added length or fullness.',
    },
  ],
  'dry-hair': [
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
      id: 'sl-k18',
      plainName: 'K18 Color Treatment',
      why: 'Added to color or lightener services to repair and strengthen bonds.',
    },
  ],
  'haircut-styling': [
    {
      id: 'sl-signature-cut',
      plainName: 'Signature Haircut',
      why: 'A tailored cut with consultation, shampoo massage, and styling.',
    },
    {
      id: 'sl-blowout',
      plainName: 'Blowout',
      why: 'A shampoo and custom style when you want polished hair without a cut.',
    },
  ],
  'bridal-event': [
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
      id: 'sl-brow-arching',
      plainName: 'Brow Arching',
      why: 'A Style Lounge brow-shaping service.',
    },
  ],
}

const QUICK_IDS = new Set([
  'mod-waxing',
  'mod-dermaplane',
  'sl-lip-wax',
  'sl-express-root',
  'sl-blowout',
  'sl-premiere',
  'mod-peel-light',
  'sl-brow-arching',
])

function resolve(seed: MatchSeed): GuidedMatch | null {
  const service = getService(seed.id)
  if (!service) return null
  return { service, plainName: seed.plainName, why: seed.why }
}

export function recommendGuide(answers: QuizAnswers): GuidedMatch[] {
  const seeds = [...(CONCERN_MATCHES[answers.concern] ?? CONCERN_MATCHES.pigmentation)]

  if (answers.timing === 'quick' && answers.concern === 'gray-color') {
    seeds.unshift({
      id: 'sl-express-root',
      plainName: 'Express Root Refresh',
      why: 'A quicker touch-up along the part line and hairline.',
    })
  }

  if (answers.timing === 'quick' && answers.concern === 'pigmentation') {
    seeds.unshift({
      id: 'mod-peel-light',
      plainName: 'Light Chemical Peel',
      why: 'The gentlest peel on the menu, described as a quick refresh with no downtime.',
    })
  }

  if (answers.timing === 'talk-first') {
    const salonConcern = [
      'gray-color',
      'length-fullness',
      'dry-hair',
      'haircut-styling',
      'bridal-event',
    ].includes(answers.concern)
    if (!salonConcern && answers.concern !== 'puffy-eyes' && answers.concern !== 'weight-gain') {
      seeds.unshift({
        id: 'mod-consult',
        plainName: 'Skincare Consultation',
        why: 'You asked to talk with someone first. This one-on-one visit is the menu’s starting conversation for skin and aesthetic goals.',
      })
    }
  }

  const matches: GuidedMatch[] = []
  const seen = new Set<string>()
  for (const seed of seeds) {
    if (seen.has(seed.id)) continue
    const match = resolve(seed)
    if (!match) continue
    seen.add(seed.id)
    matches.push(match)
  }

  if (answers.timing === 'quick') {
    matches.sort((a, b) => Number(QUICK_IDS.has(b.service.id)) - Number(QUICK_IDS.has(a.service.id)))
  }

  if (answers.timing === 'talk-first') {
    matches.sort((a, b) => Number(b.service.id === 'mod-consult' || b.service.id === 'sl-toppers') - Number(a.service.id === 'mod-consult' || a.service.id === 'sl-toppers'))
  }

  return matches.slice(0, 3)
}

export function recommendServices(answers: QuizAnswers): Service[] {
  return recommendGuide(answers).map((match) => match.service)
}
