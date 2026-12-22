import { getService, services } from './services'
import type { Service, ServiceDetailContent, ServiceFaq } from '../types'

const sisterPairings: Record<string, string[]> = {
  'mod-consult': ['sl-signature-cut', 'mod-geneo', 'sl-blowout'],
  'mod-tox': ['sl-blowout', 'mod-glowtox', 'mod-consult'],
  'mod-filler': ['sl-event-style', 'mod-tox', 'mod-consult'],
  'mod-glowtox': ['sl-bridal-event', 'mod-vipeel', 'sl-airbrush'],
  'mod-bbl-clear': ['sl-scalp', 'mod-vipeel', 'mod-consult'],
  'mod-bbl-young': ['sl-blonding', 'mod-vipeel', 'mod-peel-light'],
  'mod-bbl-bare': ['sl-lip-wax', 'mod-waxing', 'mod-glam'],
  'mod-skinpen': ['sl-premiere', 'mod-vipeel', 'mod-geneo'],
  'mod-vipeel': ['sl-blowout', 'mod-glowtox', 'mod-consult'],
  'mod-peel-light': ['sl-blowout', 'mod-dermaplane', 'mod-geneo-express'],
  'mod-peel-medium': ['sl-signature-cut', 'mod-vipeel', 'mod-consult'],
  'mod-geneo': ['sl-scalp', 'mod-dermaplane', 'sl-blowout'],
  'mod-geneo-express': ['sl-blowout', 'mod-dermaplane-express', 'mod-peel-light'],
  'mod-dermaplane': ['sl-blowout', 'mod-geneo', 'sl-signature-cut'],
  'mod-dermaplane-express': ['sl-blowout', 'mod-dermaplane', 'sl-event-blowout'],
  'mod-dermaplane-addon': ['sl-blowout', 'mod-geneo', 'mod-dermaplane'],
  'mod-brow-lam': ['sl-brow-arching', 'mod-lash-lift', 'sl-blowout'],
  'mod-brow-lam-tint': ['sl-brow-tint', 'mod-lash-lift', 'sl-event-style'],
  'mod-lash-lift': ['sl-lash-app', 'mod-brow-lam', 'sl-blowout'],
  'mod-lash-tint': ['sl-lash-app', 'mod-lash-lift', 'sl-brow-tint'],
  'mod-wax-brows': ['sl-brow-arching', 'mod-brow-lam', 'sl-mid-brow'],
  'mod-waxing': ['sl-lip-wax', 'mod-bbl-bare', 'sl-chin-wax'],
  'mod-weight-loss': ['sl-signature-cut', 'mod-consult', 'sl-scalp'],
  'mod-glam': ['sl-premiere', 'mod-geneo', 'sl-blowout'],
  'mod-luxe': ['sl-luxe-cut', 'mod-dermaplane', 'mod-geneo'],
  'mod-vip': ['sl-transformational', 'mod-skinpen', 'mod-vipeel'],
  'mod-special-tox': ['sl-blowout', 'mod-tox', 'mod-consult'],
  'mod-special-filler': ['sl-event-style', 'mod-filler', 'mod-consult'],
  'mod-special-dermaplane': ['sl-blowout', 'mod-dermaplane', 'sl-signature-cut'],
  'sl-luxe-cut': ['mod-geneo', 'sl-fusio', 'sl-blowout'],
  'sl-signature-cut': ['mod-dermaplane', 'sl-blowout', 'sl-scalp'],
  'sl-blowout': ['mod-dermaplane', 'sl-signature-cut', 'mod-geneo-express'],
  'sl-clipper': ['mod-wax-brows', 'sl-express-cut', 'sl-blowout'],
  'sl-express-cut': ['mod-peel-light', 'sl-blowout', 'sl-fringe'],
  'sl-childrens': ['mod-consult', 'sl-fringe', 'sl-express-cut'],
  'sl-fringe': ['mod-brow-lam', 'sl-signature-cut', 'sl-blowout'],
  'sl-rods-long': ['mod-dermaplane', 'sl-event-style', 'sl-blowout'],
  'sl-rods-medium': ['mod-geneo', 'sl-event-style', 'sl-blowout'],
  'sl-rods-short': ['mod-lash-lift', 'sl-event-style', 'sl-blowout'],
  'sl-global-color': ['mod-bbl-young', 'sl-k18', 'sl-blowout'],
  'sl-root-refresh': ['mod-tox', 'sl-k18', 'sl-blowout'],
  'sl-express-root': ['mod-peel-light', 'sl-root-refresh', 'sl-blowout'],
  'sl-transformational': ['mod-glowtox', 'sl-k18', 'sl-blowout'],
  'sl-blonding': ['mod-bbl-young', 'sl-k18', 'sl-blowout'],
  'sl-full-dimensional': ['mod-dermaplane', 'sl-k18', 'sl-blowout'],
  'sl-partial-dimensional': ['mod-geneo', 'sl-maintenance-dimension', 'sl-blowout'],
  'sl-maintenance-dimension': ['mod-lash-lift', 'sl-k18', 'sl-blowout'],
  'sl-micro-dimensional': ['mod-brow-lam', 'sl-full-dimensional', 'sl-blowout'],
  'sl-handtied': ['mod-filler', 'sl-tapein', 'sl-toppers'],
  'sl-tapein': ['mod-dermaplane', 'sl-handtied', 'sl-blowout'],
  'sl-ktip': ['mod-glowtox', 'sl-handtied', 'sl-toppers'],
  'sl-toppers': ['mod-consult', 'sl-handtied', 'sl-signature-cut'],
  'sl-premiere': ['mod-geneo', 'sl-fusio', 'sl-scalp'],
  'sl-fusio': ['mod-dermaplane', 'sl-luxe-cut', 'sl-premiere'],
  'sl-scalp': ['mod-geneo', 'sl-blowout', 'sl-premiere'],
  'sl-k18': ['mod-vipeel', 'sl-full-dimensional', 'sl-blowout'],
  'sl-bridal-event': ['mod-glowtox', 'mod-dermaplane', 'sl-airbrush'],
  'sl-event-wet': ['mod-dermaplane', 'sl-bridal-event', 'sl-airbrush'],
  'sl-event-style': ['mod-glowtox', 'sl-airbrush', 'mod-lash-lift'],
  'sl-airbrush': ['mod-dermaplane', 'sl-bridal-event', 'mod-glowtox'],
  'sl-flower-girl': ['mod-consult', 'sl-bridal-event', 'sl-event-blowout'],
  'sl-event-blowout': ['mod-dermaplane', 'sl-bridal-event', 'mod-geneo-express'],
  'sl-lash-app': ['mod-lash-lift', 'sl-bridal-event', 'mod-brow-lam'],
  'sl-brow-arching': ['mod-brow-lam', 'sl-brow-tint', 'mod-lash-lift'],
  'sl-brow-tint': ['mod-brow-lam-tint', 'sl-brow-arching', 'mod-lash-tint'],
  'sl-chin-wax': ['mod-waxing', 'sl-lip-wax', 'mod-dermaplane'],
  'sl-lip-wax': ['mod-waxing', 'sl-chin-wax', 'mod-dermaplane'],
  'sl-mid-brow': ['mod-wax-brows', 'sl-brow-arching', 'mod-brow-lam'],
}

const categoryExpect: Record<string, string> = {
  injectables:
    'Your visit starts with a conversation about the look you want. Brenda or Amanda will review your goals, talk through comfort, and walk you through each step before treatment. Timing varies by service, and your injector will share aftercare before you leave.',
  facials:
    'You will settle in, talk through your glow goals, and enjoy a paced appointment with cleansing, treatment, and finishing care. Your esthetician will explain each step and share simple at-home notes before you go.',
  microneedling:
    'Your provider will review your skin goals, explain the microneedling steps, and share aftercare before you leave. Timing is focused, with a personalized plan for the days that follow.',
  laser:
    'A provider will review your goals, confirm the treatment area, and walk you through what the light-based session feels like. Appointments are typically focused and efficient, with aftercare guidance before you leave.',
  'brows-lashes':
    'Your appointment begins with a quick look at your natural brow or lash shape. The specialist will explain the service, keep you comfortable, and share how to care for the finished look.',
  waxing:
    'Your specialist will confirm the area, talk through comfort, and complete the wax with a calm, efficient rhythm. You will leave with simple aftercare notes for smooth-looking skin.',
  wellness:
    'The program starts with a comprehensive consultation. Registered nurses review medical history and goals, then discuss whether a tailored plan may be a fit. This kiosk shares general program information only.',
  consultations:
    'A consultation is a calm first conversation. Your provider or stylist will talk through goals, timing, and next steps, then help you choose a service that fits.',
  memberships:
    'A team member can walk you through monthly options, savings, and how to book your included services. You can start with a conversation and choose the rhythm that fits your self-care plans.',
  haircuts:
    'Your stylist will start with a consultation, then move into shampoo, cut or style, and a finished look. Timing depends on hair length and the service you choose.',
  color:
    'Your color appointment begins with a consultation about tone, maintenance, and the look you want. Your stylist will then apply color, process, and finish with a polished style.',
  extensions:
    'Guests can book Extension Consultation and Hair Tinsel online. Full extension installs start with a consultation, where the Style Lounge team talks through length, fullness, method, care, and timing. Call (507) 437-9333 for a free extension consultation.',
  treatments:
    'These services are designed as focused add-ons or standalone hair-care moments. Your stylist will explain the treatment, apply it with care, and finish with a healthy-looking shine.',
  texture:
    'Your stylist will talk through the texture, body, or curl you want, then set and finish the hair for a lasting style.',
  bridal:
    'Bridal and event services start with a conversation about timing, hair, and the overall look. The salon team will style you in-salon and share arrival notes, including wet-hair timing when it applies.',
  'brows-waxing':
    'Your appointment is a quick, focused visit. The stylist will confirm the shape or area, complete the service, and send you off with a tidy, finished look.',
}

function faqsFor(service: Service): ServiceFaq[] {
  const common: ServiceFaq[] = [
    {
      question: 'Is this a personalized recommendation?',
      answer:
        'This page shares general information only. A consultation is the best way to talk through what fits your goals, schedule, and comfort.',
    },
    {
      question: 'How do I book?',
      answer:
        service.id === 'mod-weight-loss'
          ? 'Visit the Medical Weight Loss site or schedule a MOD appointment and select “GLP1 Weightloss Program.” You can also scan the QR code on this page.'
          : isConsultFirstExtension(service)
            ? 'Full extension installs start with a consultation. Book Extension Consultation or Hair Tinsel on Phorest, or scan the QR code on this page.'
            : `Use Book on Phorest or Scan QR on Phone to reserve with ${service.brand === 'mod' ? 'The MOD Medspa' : 'The Style Lounge Salon'}.`,
    },
  ]

  if (service.category === 'injectables') {
    return [
      {
        question: 'What does tox or filler mean in everyday language?',
        answer:
          'Tox is short for neurotoxin, commonly called a wrinkle relaxer. Filler is a hyaluronic acid gel used for areas such as cheeks or lips. Your injector will explain options in plain English.',
      },
      {
        question: 'How long does a visit usually take?',
        answer:
          'Timing depends on the areas discussed. Your injector will share the appointment rhythm and aftercare before you leave.',
      },
      ...common,
    ]
  }

  if (service.id === 'mod-weight-loss') {
    return [
      {
        question: 'What happens at the first visit?',
        answer:
          'The program begins with a comprehensive consultation. Registered nurses review medical history and goals, then discuss a tailored plan that may include GLP-1 medications.',
      },
      {
        question: 'What support is included?',
        answer:
          'Listed program features include concierge support, a HIPAA-compliant patient portal, monthly check-ins, and shot or sublingual options. Medications are shipped from a 503A pharmacy.',
      },
      {
        question: 'Does this page promise a specific outcome?',
        answer:
          'No. This is general educational information only, not individualized medical advice and not a promise of results.',
      },
      common[1],
    ]
  }

  if (service.id === 'sl-toppers') {
    return [
      {
        question: 'Where can I learn more about toppers?',
        answer:
          'Ask the Style Lounge team. Details and pricing are shared during a consultation; call (507) 437-9333.',
      },
      {
        question: 'Do I need to book a full service first?',
        answer:
          'A consultation is the place to start. The team can talk through coverage, care, and whether a topper conversation is the right next step.',
      },
      ...common,
    ]
  }

  if (service.category === 'bridal') {
    return [
      {
        question: 'Is there a sister-spa perk for brides?',
        answer:
          'Yes. Brides who book in-salon bridal services at The Style Lounge receive 15% off spa services at The MOD Medspa.',
      },
      {
        question: 'How do I plan bridal timing?',
        answer:
          'Email stylelounge.bridal@gmail.com or call (507) 437-9333. Arriving with wet hair adds $10.',
      },
      ...common,
    ]
  }

  return [
    {
      question: 'What should I wear or bring?',
      answer:
        'Come as you are. If a service has special prep, your provider or stylist will share that when you book or arrive.',
    },
    {
      question: 'Can I pair this with a sister-studio service?',
      answer:
        'Yes. Many guests plan a MOD visit and a Style Lounge visit on the same Beauty Day because both studios share 417 North Main Street.',
    },
    ...common,
  ]
}

function benefitsFor(service: Service): string[] {
  const benefits = [service.description]
  if (service.details) benefits.push(service.details)
  if (service.specialNote) benefits.push(service.specialNote)
  benefits.push(
    'Information on this page is general and educational. Your provider or stylist can help you decide what fits your goals.',
  )
  return benefits.slice(0, 4)
}

function relatedIdsFor(service: Service): string[] {
  const curated = sisterPairings[service.id] ?? []
  const related = curated
    .map((id) => getService(id))
    .filter((item): item is Service => Boolean(item) && item.id !== service.id)

  const hasSister = related.some((item) => item.brand !== service.brand)
  if (!hasSister) {
    const sister = services.find((item) => item.brand !== service.brand)
    if (sister) related.unshift(sister)
  }

  const unique: Service[] = []
  for (const item of related) {
    if (!unique.some((existing) => existing.id === item.id)) unique.push(item)
  }

  if (unique.length < 3) {
    for (const item of services) {
      if (item.id === service.id) continue
      if (unique.some((existing) => existing.id === item.id)) continue
      unique.push(item)
      if (unique.length >= 3) break
    }
  }

  return unique.slice(0, 3).map((item) => item.id)
}

export function getServiceDetail(service: Service): ServiceDetailContent {
  return {
    whatToExpect: categoryExpect[service.category],
    benefits: benefitsFor(service),
    faqs: faqsFor(service).slice(0, 4),
    relatedIds: relatedIdsFor(service),
  }
}

export function bookingActionUrl(service: Service) {
  return service.bookingUrl
}

const CONSULT_FIRST_EXTENSION_IDS = new Set(['sl-handtied', 'sl-tapein', 'sl-ktip', 'sl-toppers'])

export function isConsultFirstExtension(service: Service) {
  return CONSULT_FIRST_EXTENSION_IDS.has(service.id)
}

export function bookingActionLabel(service: Service) {
  if (isConsultFirstExtension(service)) return 'Book Extension Consultation'
  return 'Book on Phorest'
}
