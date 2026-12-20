import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { NavFrame, QuizAnswers, QuizPath, ScreenId, SpinPerk } from '../types'

interface ConciergeState {
  screen: ScreenId
  serviceId: string | null
  history: NavFrame[]
  wishlistIds: string[]
  quizAnswers: QuizAnswers
  quizStep: number
  spunPerk: SpinPerk | null
  hasSpun: boolean
  qrTarget: { title: string; url: string } | null
}

interface ConciergeContextValue extends ConciergeState {
  goTo: (screen: ScreenId) => void
  openService: (serviceId: string) => void
  openBeautyDay: () => void
  startQuiz: (path?: QuizPath) => void
  goHome: () => void
  goBack: () => void
  resetGuest: () => void
  toggleWishlist: (id: string) => void
  clearWishlist: () => void
  setQuizAnswer: (questionId: string, optionId: string) => void
  setQuizStep: (step: number) => void
  setSpunPerk: (perk: SpinPerk) => void
  openQr: (title: string, url: string) => void
  closeQr: () => void
}

const initialState: ConciergeState = {
  screen: 'welcome',
  serviceId: null,
  history: [],
  wishlistIds: [],
  quizAnswers: {},
  quizStep: 0,
  spunPerk: null,
  hasSpun: false,
  qrTarget: null,
}

const ConciergeContext = createContext<ConciergeContextValue | null>(null)

function currentFrame(state: ConciergeState): NavFrame {
  return { screen: state.screen, serviceId: state.serviceId }
}

export function ConciergeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConciergeState>(initialState)

  const goTo = useCallback((screen: ScreenId) => {
    setState((prev) => ({
      ...prev,
      history:
        prev.screen === screen && prev.serviceId === null
          ? prev.history
          : [...prev.history, currentFrame(prev)],
      screen,
      serviceId: null,
      qrTarget: null,
    }))
  }, [])

  const openService = useCallback((serviceId: string) => {
    setState((prev) => ({
      ...prev,
      history:
        prev.screen === 'detail' && prev.serviceId === serviceId
          ? prev.history
          : [...prev.history, currentFrame(prev)],
      screen: 'detail',
      serviceId,
      qrTarget: null,
    }))
  }, [])

  const openBeautyDay = useCallback(() => {
    setState((prev) => ({
      ...prev,
      history:
        prev.screen === 'beauty-day' ? prev.history : [...prev.history, currentFrame(prev)],
      screen: 'beauty-day',
      serviceId: null,
      qrTarget: null,
    }))
  }, [])

  const startQuiz = useCallback((path?: QuizPath) => {
    const selectedPath = path === 'skin' || path === 'hair' ? path : undefined
    const quizAnswers: QuizAnswers = selectedPath ? { path: selectedPath } : {}
    setState((prev) => ({
      ...prev,
      history: prev.screen === 'quiz' ? prev.history : [...prev.history, currentFrame(prev)],
      screen: 'quiz',
      serviceId: null,
      quizAnswers,
      quizStep: selectedPath ? 1 : 0,
      qrTarget: null,
    }))
  }, [])

  const goHome = useCallback(() => {
    setState((prev) => ({
      ...prev,
      screen: 'welcome',
      serviceId: null,
      history: [],
      qrTarget: null,
    }))
  }, [])

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.screen === 'quiz' && prev.quizStep > 0) {
        return { ...prev, quizStep: prev.quizStep - 1 }
      }
      const history = [...prev.history]
      const previous = history.pop() ?? { screen: 'welcome' as const, serviceId: null }
      return {
        ...prev,
        history,
        screen: previous.screen,
        serviceId: previous.serviceId,
        qrTarget: null,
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

  const openQr = useCallback((title: string, url: string) => {
    setState((prev) => ({ ...prev, qrTarget: { title, url } }))
  }, [])

  const closeQr = useCallback(() => {
    setState((prev) => ({ ...prev, qrTarget: null }))
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      goTo,
      openService,
      openBeautyDay,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
      toggleWishlist,
      clearWishlist,
      setQuizAnswer,
      setQuizStep,
      setSpunPerk,
      openQr,
      closeQr,
    }),
    [
      state,
      goTo,
      openService,
      openBeautyDay,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
      toggleWishlist,
      clearWishlist,
      setQuizAnswer,
      setQuizStep,
      setSpunPerk,
      openQr,
      closeQr,
    ],
  )

  return <ConciergeContext.Provider value={value}>{children}</ConciergeContext.Provider>
}

export function useConcierge() {
  const ctx = useContext(ConciergeContext)
  if (!ctx) throw new Error('useConcierge must be used within ConciergeProvider')
  return ctx
}
