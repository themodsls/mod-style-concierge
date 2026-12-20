import { assetUrl } from '../lib/assets'
import type { QuizQuestion } from '../types'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'moment',
    prompt: 'What kind of moment are you in the mood for today?',
    options: [
      {
        id: 'instant-glow',
        label: 'Instant Glow',
        hint: 'Fresh, luminous, event-ready skin',
        photo: assetUrl('photos/mod-dermaplane.jpg'),
        icon: '✦',
      },
      {
        id: 'hair-refresh',
        label: 'Hair Refresh',
        hint: 'A cut, color, or polished finish',
        photo: assetUrl('photos/sl-cut.jpg'),
        icon: '✂',
      },
      {
        id: 'self-care',
        label: 'Full Self-Care Day',
        hint: 'Skin, hair, and a slower pace',
        photo: assetUrl('photos/mod-geneo.jpg'),
        icon: '❀',
      },
      {
        id: 'event-prep',
        label: 'Big Event Prep',
        hint: 'Bridal, photos, or a celebration',
        photo: assetUrl('photos/sl-bridal.jpg'),
        icon: '♡',
      },
    ],
  },
  {
    id: 'skin',
    prompt: 'Which skin vibe excites you most?',
    options: [
      {
        id: 'glass-skin',
        label: 'Glass-Skin Radiance',
        hint: 'Smooth, lit-from-within glow',
        photo: assetUrl('photos/mod-geneo.jpg'),
        icon: '✧',
      },
      {
        id: 'smooth-expression',
        label: 'Smooth & Refreshed Expression',
        hint: 'Soft, rested-looking features',
        photo: assetUrl('photos/mod-tox-vials.jpg'),
        icon: '◇',
      },
      {
        id: 'even-tone',
        label: 'Even Tone & Brightening',
        hint: 'Clearer, more even-looking skin',
        photo: assetUrl('photos/mod-vipeel.jpg'),
        icon: '☀',
      },
      {
        id: 'calm-hydrated',
        label: 'Calm & Hydrated',
        hint: 'Comfortable, nourished skin',
        photo: assetUrl('photos/mod-skincare.jpg'),
        icon: '☁',
      },
    ],
  },
  {
    id: 'hair',
    prompt: "What's your dream hair goal right now?",
    options: [
      {
        id: 'dimensional-color',
        label: 'Dimensional Color & Shine',
        hint: 'Highlights, blonding, or rich tone',
        photo: assetUrl('photos/sl-color.jpg'),
        icon: '◈',
      },
      {
        id: 'fuller-longer',
        label: 'Fuller, Longer Hair or Seamless Coverage',
        hint: 'Length, volume, or natural-looking coverage',
        photo: assetUrl('photos/sl-extensions-result.jpg'),
        icon: '❋',
      },
      {
        id: 'cut-blowout',
        label: 'Effortless Cut & Blowout',
        hint: 'Shape, movement, and polish',
        photo: assetUrl('photos/sl-blowout.jpg'),
        icon: '✺',
      },
      {
        id: 'bridal-styling',
        label: 'Bridal or Event Styling',
        hint: 'Hair and makeup for the big day',
        photo: assetUrl('photos/sl-bridal.jpg'),
        icon: '♕',
      },
    ],
  },
  {
    id: 'wellness',
    prompt: 'Are you curious about wellness or low-maintenance daily beauty?',
    options: [
      {
        id: 'energized-wellness',
        label: 'Energized Wellness Support',
        hint: 'Explore MOD Medical Weight Loss',
        icon: '◎',
      },
      {
        id: 'brows-lashes',
        label: 'Wake-Up-Ready Brows & Lashes',
        hint: 'Soft definition with less daily makeup',
        photo: assetUrl('photos/mod-lashlift.jpg'),
        icon: '◉',
      },
      {
        id: 'monthly-glow',
        label: 'Monthly Glow Routine',
        hint: 'A membership rhythm for ongoing care',
        photo: assetUrl('photos/mod-skincare.jpg'),
        icon: '☾',
      },
      {
        id: 'browsing',
        label: 'Just Browsing for Fun',
        hint: 'A relaxed look around both studios',
        photo: assetUrl('photos/sl-style.jpg'),
        icon: '☺',
      },
    ],
  },
  {
    id: 'time',
    prompt: 'How much time or downtime fits your schedule?',
    options: [
      {
        id: 'quick',
        label: 'Quick Refresh, Zero Downtime',
        hint: 'In, glowing, and on with your day',
        photo: assetUrl('photos/mod-dermaplane.jpg'),
        icon: '⚡',
      },
      {
        id: 'sixty',
        label: 'Relaxing 60-Min Escape',
        hint: 'A full appointment to unwind',
        photo: assetUrl('photos/sl-shampoo.jpg'),
        icon: '⌛',
      },
      {
        id: 'high-impact',
        label: 'High-Impact Renewal',
        hint: 'A more transformative visit',
        photo: assetUrl('photos/mod-skinpen.jpg'),
        icon: '★',
      },
      {
        id: 'expert-chat',
        label: 'Just Want an Expert Chat First',
        hint: 'Start with a consultation',
        photo: assetUrl('photos/mod-injectors.jpg'),
        icon: '✎',
      },
    ],
  },
  {
    id: 'perk',
    prompt: 'Which sister-brand perk sounds most fun to unlock?',
    options: [
      {
        id: 'mod-treat',
        label: 'MOD Medspa Treat',
        hint: 'Skin, glow, or injectable-inspired perks',
        photo: assetUrl('photos/mod-injectors.jpg'),
        icon: 'M',
      },
      {
        id: 'sl-treat',
        label: 'Style Lounge Treat',
        hint: 'Hair, brows, or salon finishing perks',
        photo: assetUrl('photos/sl-color.jpg'),
        icon: 'S',
      },
      {
        id: 'surprise',
        label: 'Surprise Me!',
        hint: 'A little of both studios',
        photo: assetUrl('photos/sl-style.jpg'),
        icon: '✦',
      },
    ],
  },
]
