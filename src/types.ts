export type BrandId = 'mod' | 'style-lounge'

export type ScreenId =
  | 'welcome'
  | 'mod'
  | 'style-lounge'
  | 'all'
  | 'quiz'
  | 'results'
  | 'treatment-plans'
  | 'detail'
  | 'full-service-menu'
  | 'products'
  | 'beauty-edit'
  | 'instagram'
  | 'before-after'

export type TransformationDisplayMode = 'combined' | 'before-after-pair'

export type TransformationCategory =
  | 'BBL Forever Young'
  | 'SkinPen Microneedling'
  | 'VI Peel'
  | 'Hair Color & Styling'

export interface TransformationItem {
  id: string
  brand: BrandId
  category: TransformationCategory
  title: string
  displayMode: TransformationDisplayMode
  image?: string
  beforeImage?: string
  afterImage?: string
  relatedServiceId: string
  summary: string
  postDate: string
}

export interface NavFrame {
  screen: ScreenId
  serviceId: string | null
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceDetailContent {
  whatToExpect: string
  benefits: string[]
  faqs: ServiceFaq[]
  relatedIds: string[]
}

export type ModCategory =
  | 'injectables'
  | 'facials'
  | 'microneedling'
  | 'laser'
  | 'brows-lashes'
  | 'waxing'
  | 'brows-waxing'
  | 'wellness'
  | 'consultations'
  | 'memberships'

export type StyleLoungeCategory =
  | 'haircuts'
  | 'color'
  | 'extensions'
  | 'treatments'
  | 'texture'
  | 'bridal'
  | 'brows-waxing'
  | 'consultations'

export type ServiceCategory = ModCategory | StyleLoungeCategory

export interface Service {
  id: string
  brand: BrandId
  category: ServiceCategory
  name: string
  price: string
  description: string
  details?: string
  photo?: string
  photoPosition?: string
  bookingUrl: string
  infoUrl?: string
  specialPrice?: string
  specialNote?: string
  tags: string[]
  listedOnline?: boolean
}

export type QuizPath = 'skin' | 'hair'

export interface QuizOption {
  id: string
  label: string
  hint: string
  photo?: string
  icon: string
  group?: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: QuizOption[]
}

export type QuizAnswers = Record<string, string>

export interface SpinPerk {
  id: string
  brand: BrandId
  title: string
  detail: string
  wheelLabel: string
}

export interface SpecialOffer {
  id: string
  brand: BrandId
  title: string
  price: string
  note: string
  photo?: string
  bookingUrl: string
}
