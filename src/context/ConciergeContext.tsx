import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { QuizAnswers, ScreenId, Service, SpinPerk } from '../types'

interface ConciergeState {
  screen: ScreenId
  history: ScreenId[]
  wishlistIds: string[]
  quizAnswers: QuizAnswers
  quizStep: number
  spunPerk: SpinPerk | null
  hasSpun: boolean
  previewService: Service | null
  qrTarget: { title: string; url: string } | null
  wishlistOpen: boolean
}

interface ConciergeContextValue extends ConciergeState {
  goTo: (screen: ScreenId) => void
  startQuiz: () => void
  goHome: () => void
  goBack: () => void
  resetGuest: () => void
  toggleWishlist: (id: string) => void
  clearWishlist: () => void
  setQuizAnswer: (questionId: string, optionId: string) => void
  setQuizStep: (step: number) => void
  setSpunPerk: (perk: SpinPerk) => void
  openPreview: (service: Service) => void
  closePreview: () => void
  openQr: (title: string, url: string) => void
  closeQr: () => void
  setWishlistOpen: (open: boolean) => void
}

const initialState: ConciergeState = {
  screen: 'welcome',
  history: [],
  wishlistIds: [],
  quizAnswers: {},
  quizStep: 0,
  spunPerk: null,
  hasSpun: false,
  previewService: null,
  qrTarget: null,
  wishlistOpen: false,
}

const ConciergeContext = createContext<ConciergeContextValue | null>(null)

export function ConciergeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConciergeState>(initialState)

  const goTo = useCallback((screen: ScreenId) => {
    setState((prev) => ({
      ...prev,
      history: prev.screen === screen ? prev.history : [...prev.history, prev.screen],
      screen,
      previewService: null,
      qrTarget: null,
      wishlistOpen: false,
    }))
  }, [])

  const startQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      history: prev.screen === 'quiz' ? prev.history : [...prev.history, prev.screen],
      screen: 'quiz',
      quizAnswers: {},
      quizStep: 0,
      previewService: null,
      qrTarget: null,
      wishlistOpen: false,
    }))
  }, [])

  const goHome = useCallback(() => {
    setState((prev) => ({
      ...prev,
      screen: 'welcome',
      history: [],
      previewService: null,
      qrTarget: null,
      wishlistOpen: false,
    }))
  }, [])

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.screen === 'quiz' && prev.quizStep > 0) {
        return { ...prev, quizStep: prev.quizStep - 1 }
      }
      const history = [...prev.history]
      const previous = history.pop() ?? 'welcome'
      return {
        ...prev,
        history,
        screen: previous,
        previewService: null,
        qrTarget: null,
        wishlistOpen: false,
      }
    })
  }, [])

  const resetGuest = useCallback(() => {
    setState(initialState)
  }, [])

  const toggleWishlist = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      wishlistIds: prev.wishlistIds.includes(id)
        ? prev.wishlistIds.filter((item) => item !== id)
        : [...prev.wishlistIds, id],
    }))
  }, [])

  const clearWishlist = useCallback(() => {
    setState((prev) => ({ ...prev, wishlistIds: [] }))
  }, [])

  const setQuizAnswer = useCallback((questionId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionId },
    }))
  }, [])

  const setQuizStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, quizStep: step }))
  }, [])

  const setSpunPerk = useCallback((perk: SpinPerk) => {
    setState((prev) => ({ ...prev, spunPerk: perk, hasSpun: true }))
  }, [])

  const openPreview = useCallback((service: Service) => {
    setState((prev) => ({ ...prev, previewService: service }))
  }, [])

  const closePreview = useCallback(() => {
    setState((prev) => ({ ...prev, previewService: null }))
  }, [])

  const openQr = useCallback((title: string, url: string) => {
    setState((prev) => ({ ...prev, qrTarget: { title, url } }))
  }, [])

  const closeQr = useCallback(() => {
    setState((prev) => ({ ...prev, qrTarget: null }))
  }, [])

  const setWishlistOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, wishlistOpen: open }))
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      goTo,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
      toggleWishlist,
      clearWishlist,
      setQuizAnswer,
      setQuizStep,
      setSpunPerk,
      openPreview,
      closePreview,
      openQr,
      closeQr,
      setWishlistOpen,
    }),
    [
      state,
      goTo,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
      toggleWishlist,
      clearWishlist,
      setQuizAnswer,
      setQuizStep,
      setSpunPerk,
      openPreview,
      closePreview,
      openQr,
      closeQr,
      setWishlistOpen,
    ],
  )

  return <ConciergeContext.Provider value={value}>{children}</ConciergeContext.Provider>
}

export function useConcierge() {
  const ctx = useContext(ConciergeContext)
  if (!ctx) throw new Error('useConcierge must be used within ConciergeProvider')
  return ctx
}
