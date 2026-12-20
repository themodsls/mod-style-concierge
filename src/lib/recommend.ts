import { getService } from '../data/services'
import type { QuizAnswers, Service } from '../types'

const FALLBACK_IDS = [
  'mod-dermaplane',
  'sl-blowout',
  'mod-geneo',
  'sl-signature-cut',
]

function add(scores: Record<string, number>, ids: string[], points: number) {
  for (const id of ids) {
    scores[id] = (scores[id] ?? 0) + points
  }
}

export function recommendServices(answers: QuizAnswers): Service[] {
  const scores: Record<string, number> = {}

  switch (answers.moment) {
    case 'instant-glow':
      add(scores, ['mod-dermaplane', 'mod-geneo-express', 'mod-peel-light', 'sl-blowout'], 5)
      break
    case 'hair-refresh':
      add(scores, ['sl-signature-cut', 'sl-blowout', 'sl-partial-dimensional', 'mod-dermaplane'], 5)
      break
    case 'self-care':
      add(scores, ['mod-geneo', 'sl-luxe-cut', 'sl-scalp', 'mod-glam'], 5)
      break
    case 'event-prep':
      add(scores, ['sl-bridal-event', 'mod-dermaplane', 'sl-airbrush', 'sl-event-style'], 5)
      break
  }

  switch (answers.skin) {
    case 'glass-skin':
      add(scores, ['mod-geneo', 'mod-dermaplane', 'mod-vipeel', 'mod-peel-light'], 4)
      break
    case 'smooth-expression':
      add(scores, ['mod-tox', 'mod-glowtox', 'mod-skinpen', 'mod-filler'], 4)
      break
    case 'even-tone':
      add(scores, ['mod-vipeel', 'mod-bbl-young', 'mod-peel-light', 'sl-blonding'], 4)
      break
    case 'calm-hydrated':
      add(scores, ['mod-geneo', 'mod-consult', 'sl-scalp', 'mod-glam'], 4)
      break
  }

  switch (answers.hair) {
    case 'dimensional-color':
      add(scores, ['sl-full-dimensional', 'sl-blonding', 'sl-transformational', 'sl-k18'], 5)
      break
    case 'fuller-longer':
      add(scores, ['sl-handtied', 'sl-tapein', 'sl-ktip', 'sl-toppers'], 5)
      break
    case 'cut-blowout':
      add(scores, ['sl-signature-cut', 'sl-blowout', 'sl-luxe-cut'], 5)
      break
    case 'bridal-styling':
      add(scores, ['sl-bridal-event', 'sl-airbrush', 'mod-dermaplane', 'sl-event-style'], 5)
      break
  }

  switch (answers.wellness) {
    case 'energized-wellness':
      add(scores, ['mod-weight-loss', 'mod-consult', 'sl-scalp'], 6)
      break
    case 'brows-lashes':
      add(scores, ['mod-brow-lam-tint', 'mod-lash-lift', 'sl-brow-arching'], 6)
      break
    case 'monthly-glow':
      add(scores, ['mod-glam', 'mod-luxe', 'sl-premiere'], 6)
      break
    case 'browsing':
      add(scores, ['mod-consult', 'sl-blowout', 'mod-geneo'], 3)
      break
  }

  switch (answers.time) {
    case 'quick':
      add(scores, ['mod-dermaplane-express', 'sl-blowout', 'mod-peel-light', 'sl-express-cut'], 3)
      break
    case 'sixty':
      add(scores, ['mod-geneo', 'sl-signature-cut', 'sl-scalp'], 3)
      break
    case 'high-impact':
      add(scores, ['mod-skinpen', 'mod-vipeel', 'sl-transformational', 'sl-handtied'], 3)
      break
    case 'expert-chat':
      add(scores, ['mod-consult', 'sl-toppers', 'mod-weight-loss'], 3)
      break
  }

  switch (answers.perk) {
    case 'mod-treat':
      add(scores, ['mod-dermaplane', 'mod-tox', 'mod-geneo', 'mod-consult'], 2)
      break
    case 'sl-treat':
      add(scores, ['sl-blowout', 'sl-full-dimensional', 'sl-brow-arching'], 2)
      break
    case 'surprise':
      add(scores, ['mod-geneo', 'sl-luxe-cut', 'mod-lash-lift', 'sl-bridal-event'], 2)
      break
  }

  const ranked = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => getService(id))
    .filter((service): service is Service => Boolean(service))

  const picked: Service[] = []
  const seen = new Set<string>()

  const take = (service: Service | undefined) => {
    if (!service || seen.has(service.id) || picked.length >= 4) return
    seen.add(service.id)
    picked.push(service)
  }

  const firstMod = ranked.find((service) => service.brand === 'mod')
  const firstSl = ranked.find((service) => service.brand === 'style-lounge')
  take(firstMod)
  take(firstSl)

  for (const service of ranked) take(service)
  for (const id of FALLBACK_IDS) take(getService(id))

  return picked.slice(0, 4)
}
