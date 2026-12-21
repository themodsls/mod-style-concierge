import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { hashForRoute, parseHash, titleForRoute } from '../lib/routes'
import type { BrandId, NavFrame, QuizAnswers, QuizPath, ScreenId, SpinPerk } from '../types'

interface ConciergeState {
  screen: ScreenId
  serviceId: string | null
  history: NavFrame[]
  quizAnswers: QuizAnswers
  quizStep: number
  spunPerks: Partial<Record<BrandId, SpinPerk>>
  qrTarget: { title: string; url: string } | null
}

interface ConciergeContextValue extends ConciergeState {
  goTo: (screen: ScreenId) => void
  openService: (serviceId: string) => void
  openFullServiceMenu: () => void
  startQuiz: (path?: QuizPath) => void
  goHome: () => void
  goBack: () => void
  resetGuest: () => void
  setQuizAnswer: (questionId: string, optionId: string) => void
  setQuizStep: (step: number) => void
  setSpunPerk: (perk: SpinPerk) => void
  openQr: (title: string, url: string) => void
  closeQr: () => void
}

const blankState: ConciergeState = {
  screen: 'welcome',
  serviceId: null,
  history: [],
  quizAnswers: {},
  quizStep: 0,
  spunPerks: {},
  qrTarget: null,
}

const ConciergeContext = createContext<ConciergeContextValue | null>(null)

function currentFrame(state: ConciergeState): NavFrame {
  return { screen: state.screen, serviceId: state.serviceId }
}

function hashesMatch(nextHash: string, current: string) {
  return nextHash === current || (nextHash === '' && (current === '' || current === '#'))
}

function writeHash(screen: ScreenId, serviceId: string | null, replace = false) {
  const nextHash = hashForRoute(screen, serviceId)
  const current = window.location.hash
  if (hashesMatch(nextHash, current)) {
    return
  }
  const url = `${window.location.pathname}${window.location.search}${nextHash}`
  if (replace) {
    window.history.replaceState(null, '', url)
    return
  }
  window.history.pushState(null, '', url)
}

function canonicalizeHash() {
  const parsed = parseHash(window.location.hash)
  writeHash(parsed.screen, parsed.serviceId, true)
}

function initialStateFromHash(): ConciergeState {
  if (typeof window === 'undefined') return blankState
  const parsed = parseHash(window.location.hash)
  return { ...blankState, screen: parsed.screen, serviceId: parsed.serviceId }
}

export function ConciergeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConciergeState>(initialStateFromHash)
  const didInitHash = useRef(false)

  useEffect(() => {
    document.title = titleForRoute(state.screen)
  }, [state.screen])

  useEffect(() => {
    writeHash(state.screen, state.serviceId, !didInitHash.current)
    didInitHash.current = true
  }, [state.screen, state.serviceId])

  useEffect(() => {
    const applyHash = () => {
      const parsed = parseHash(window.location.hash)
      canonicalizeHash()
      setState((prev) => {
        if (prev.screen === parsed.screen && prev.serviceId === parsed.serviceId) {
          return prev
        }
        return {
          ...prev,
          screen: parsed.screen,
          serviceId: parsed.serviceId,
          qrTarget: null,
        }
      })
    }

    canonicalizeHash()
    window.addEventListener('hashchange', applyHash)
    window.addEventListener('popstate', applyHash)
    return () => {
      window.removeEventListener('hashchange', applyHash)
      window.removeEventListener('popstate', applyHash)
    }
  }, [])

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

  const openFullServiceMenu = useCallback(() => {
    setState((prev) => ({
      ...prev,
      history:
        prev.screen === 'full-service-menu'
          ? prev.history
          : [...prev.history, currentFrame(prev)],
      screen: 'full-service-menu',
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
    setState(blankState)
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
    setState((prev) => ({
      ...prev,
      spunPerks: { ...prev.spunPerks, [perk.brand]: perk },
    }))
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
      openFullServiceMenu,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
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
      openFullServiceMenu,
      startQuiz,
      goHome,
      goBack,
      resetGuest,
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
