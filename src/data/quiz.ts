import type { QuizPath, QuizQuestion } from '../types'

export const QUIZ_TITLE = 'Find Your Perfect Service'

export const qualifierQuestion: QuizQuestion = {
  id: 'path',
  prompt: 'Are you looking for Skin or Hair today?',
  options: [
    {
      id: 'skin',
      label: 'Skin',
      hint: 'The MOD Medspa — injectables, facials, laser, brows, and lashes',
      icon: '',
    },
    {
      id: 'hair',
      label: 'Hair',
      hint: 'The Style Lounge Salon — color, cuts, extensions, treatments, and event styling',
      icon: '',
    },
  ],
}

export const skinQuestions: QuizQuestion[] = [
  {
    id: 'skin-goal',
    prompt: 'What is your primary skin goal?',
    options: [
      {
        id: 'fine-lines',
        label: 'Soften fine lines and wrinkles',
        hint: 'Neurotoxin / wrinkle relaxer for expression lines',
        icon: '',
      },
      {
        id: 'volume',
        label: 'Restore lost volume in face and/or lips',
        hint: 'Cheek or lip filler for natural-looking volume',
        icon: '',
      },
      {
        id: 'unwanted-hair',
        label: 'Remove unwanted hair',
        hint: 'Laser hair removal or waxing for smoother skin',
        icon: '',
      },
      {
        id: 'lashes',
        label: 'Lifted, fuller-looking lashes',
        hint: 'Lash lift and tint for a more open, defined look',
        icon: '',
      },
      {
        id: 'brows',
        label: 'Cover gray brows or darken brow color',
        hint: 'Brow tint, with wax or lamination if you want more definition',
        icon: '',
      },
      {
        id: 'acne-scars',
        label: 'Improve acne scars',
        hint: 'Microneedling or peels for smoother-looking texture',
        icon: '',
      },
      {
        id: 'acne',
        label: 'Improve acne',
        hint: 'Forever Clear BBL, a light treatment listed for acne',
        icon: '',
      },
      {
        id: 'pigmentation',
        label: 'Improve pigmentation, such as reds or browns',
        hint: 'Forever Young BBL for spots, freckles, and visible redness',
        icon: '',
      },
      {
        id: 'brighten',
        label: 'Brighten skin',
        hint: 'Dermaplaning, a peel, or a glow facial',
        icon: '',
      },
      {
        id: 'weight',
        label: 'Manage weight',
        hint: 'Medical weight management, starting with a consultation',
        icon: '',
      },
      {
        id: 'consult',
        label: "I don't know where to start — I'd like to talk to a professional about my options",
        hint: 'Book a one-on-one consultation with The MOD Medspa team to walk through your goals together',
        icon: '',
      },
    ],
  },
  {
    id: 'skin-experience',
    prompt: 'How familiar are you with these services?',
    options: [
      {
        id: 'first-time',
        label: 'This would be my first visit',
        hint: 'I would like a calm, beginner-friendly starting point',
        icon: '',
      },
      {
        id: 'some-experience',
        label: 'I have tried a few services',
        hint: 'I know the basics and want a clear next step',
        icon: '',
      },
      {
        id: 'returning',
        label: 'I already know what I like',
        hint: 'Show the menu services that match this goal most closely',
        icon: '',
      },
    ],
  },
  {
    id: 'skin-downtime',
    prompt: 'How much downtime feels comfortable?',
    options: [
      {
        id: 'no-downtime',
        label: 'Little to no downtime',
        hint: 'I want to get back to my day looking polished',
        icon: '',
      },
      {
        id: 'some-downtime',
        label: 'A few days of renewal is okay',
        hint: 'I am open to services with a short visible recovery',
        icon: '',
      },
      {
        id: 'talk-first',
        label: 'I would rather talk with someone first',
        hint: 'A consultation is the best first step for me',
        icon: '',
      },
    ],
  },
  {
    id: 'skin-start',
    prompt: 'How would you like to begin?',
    options: [
      {
        id: 'quick',
        label: 'Something fairly quick',
        hint: 'A shorter visit, if the menu has one that fits',
        icon: '',
      },
      {
        id: 'full-visit',
        label: 'I have time for a full appointment',
        hint: 'Show the services that most closely match',
        icon: '',
      },
      {
        id: 'talk-first',
        label: 'Start with a conversation',
        hint: 'Begin with a skincare consultation',
        icon: '',
      },
    ],
  },
]

export const hairQuestions: QuizQuestion[] = [
  {
    id: 'hair-goal',
    prompt: 'What is your primary hair goal?',
    options: [
      {
        id: 'color',
        label: 'Dimensional color or blonding',
        hint: 'Highlights, lowlights, all-over color, or a blonde refresh',
        icon: '',
      },
      {
        id: 'cut',
        label: 'Precision cut & styling',
        hint: 'A haircut, a blowout, or both',
        icon: '',
      },
      {
        id: 'extensions',
        label: 'Extensions',
        hint: 'Added length or fullness, starting with a consultation',
        icon: '',
      },
      {
        id: 'treatment',
        label: 'Smoothing or conditioning treatment',
        hint: 'Care for hair that feels dry, dull, or stressed',
        icon: '',
      },
      {
        id: 'bridal',
        label: 'Bridal or event styling',
        hint: 'Hair for a wedding, photos, or a celebration',
        icon: '',
      },
    ],
  },
  {
    id: 'hair-maintenance',
    prompt: 'How often do you like to be in the salon?',
    options: [
      {
        id: 'low',
        label: 'Lower maintenance',
        hint: 'I prefer a look that can go longer between visits',
        icon: '',
      },
      {
        id: 'regular',
        label: 'A regular salon rhythm',
        hint: 'I am happy to come in for refreshes and upkeep',
        icon: '',
      },
      {
        id: 'occasion',
        label: 'Mostly for a special occasion',
        hint: 'A one-time style, event, or celebration',
        icon: '',
      },
    ],
  },
  {
    id: 'hair-finish',
    prompt: 'What finish or vibe are you hoping for?',
    options: [
      {
        id: 'natural',
        label: 'Soft and natural',
        hint: 'Lived-in, wearable, and easy to keep up',
        icon: '',
      },
      {
        id: 'polished',
        label: 'Polished and camera-ready',
        hint: 'Smooth, finished, and ready for plans or photos',
        icon: '',
      },
      {
        id: 'bold',
        label: 'A bolder transformation',
        hint: 'A more noticeable change in color, length, or shape',
        icon: '',
      },
    ],
  },
  {
    id: 'hair-start',
    prompt: 'How would you like to begin?',
    options: [
      {
        id: 'book',
        label: 'Show services I can book',
        hint: 'Take me to Style Lounge options that match',
        icon: '',
      },
      {
        id: 'consult',
        label: 'I would rather talk with a stylist first',
        hint: 'Especially helpful for color changes and extensions',
        icon: '',
      },
      {
        id: 'quick',
        label: 'Something fairly quick',
        hint: 'A shorter visit, if the menu has one that fits',
        icon: '',
      },
    ],
  },
]

export function isQuizPath(value: string | undefined): value is QuizPath {
  return value === 'skin' || value === 'hair'
}

export function questionsForPath(path: string | undefined): QuizQuestion[] {
  if (path === 'skin') return [qualifierQuestion, ...skinQuestions]
  if (path === 'hair') return [qualifierQuestion, ...hairQuestions]
  return [qualifierQuestion]
}
