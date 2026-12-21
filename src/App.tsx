import { ConciergeBar } from './components/ConciergeBar'
import { InactivityReset } from './components/InactivityReset'
import { QrModal } from './components/QrModal'
import { SiteFooter } from './components/SiteFooter'
import { useEffect } from 'react'
import { ConciergeProvider, useConcierge } from './context/ConciergeContext'
import { getService } from './data/services'
import { BeautyEditScreen } from './screens/BeautyEditScreen'
import { DirectoryScreen } from './screens/DirectoryScreen'
import { FullServiceMenuScreen } from './screens/FullServiceMenuScreen'
import { QuizScreen } from './screens/QuizScreen'
import { ResultsScreen } from './screens/ResultsScreen'
import { ServiceDetailScreen } from './screens/ServiceDetailScreen'
import { InstagramScreen } from './screens/InstagramScreen'
import { ProductsScreen } from './screens/ProductsScreen'
import { TreatmentPlansScreen } from './screens/TreatmentPlansScreen'
import { BeforeAfterScreen } from './screens/BeforeAfterScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'

function brandForScreen(screen: string, serviceId: string | null) {
  if (screen === 'mod') return 'mod'
  if (screen === 'style-lounge') return 'style-lounge'
  if (screen === 'detail' && serviceId) {
    return getService(serviceId)?.brand ?? 'shared'
  }
  return 'shared'
}

function ConciergeApp() {
  const { screen, serviceId } = useConcierge()
  const brand = brandForScreen(screen, serviceId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen, serviceId])

  return (
    <div className="brand-shell min-h-svh" data-brand={brand}>
      <ConciergeBar />
      <main className="kiosk-scroll">
        {screen === 'welcome' && <WelcomeScreen />}
        {screen === 'mod' && <DirectoryScreen key="mod" brand="mod" />}
        {screen === 'style-lounge' && <DirectoryScreen key="style-lounge" brand="style-lounge" />}
        {screen === 'all' && <DirectoryScreen key="all" brand="all" />}
        {screen === 'quiz' && <QuizScreen />}
        {screen === 'results' && <ResultsScreen />}
        {screen === 'treatment-plans' && <TreatmentPlansScreen />}
        {screen === 'detail' && <ServiceDetailScreen key={serviceId ?? 'detail'} />}
        {screen === 'full-service-menu' && <FullServiceMenuScreen />}
        {screen === 'products' && <ProductsScreen />}
        {screen === 'beauty-edit' && <BeautyEditScreen />}
        {screen === 'instagram' && <InstagramScreen />}
        {screen === 'before-after' && <BeforeAfterScreen />}
      </main>
      <SiteFooter />
      <QrModal />
      <InactivityReset />
    </div>
  )
}

export default function App() {
  return (
    <ConciergeProvider>
      <ConciergeApp />
    </ConciergeProvider>
  )
}
