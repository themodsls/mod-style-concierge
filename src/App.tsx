import { ConciergeBar } from './components/ConciergeBar'
import { InactivityReset } from './components/InactivityReset'
import { QrModal } from './components/QrModal'
import { ConciergeProvider, useConcierge } from './context/ConciergeContext'
import { BeautyDayScreen } from './screens/BeautyDayScreen'
import { BeautyEditScreen } from './screens/BeautyEditScreen'
import { DirectoryScreen } from './screens/DirectoryScreen'
import { QuizScreen } from './screens/QuizScreen'
import { ResultsScreen } from './screens/ResultsScreen'
import { ServiceDetailScreen } from './screens/ServiceDetailScreen'
import { TransformationGalleryScreen } from './screens/TransformationGalleryScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'

function ConciergeApp() {
  const { screen, serviceId } = useConcierge()

  return (
    <div className="min-h-svh bg-cream text-charcoal">
      <ConciergeBar />
      <main className="kiosk-scroll pb-10">
        {screen === 'welcome' && <WelcomeScreen />}
        {screen === 'mod' && <DirectoryScreen key="mod" brand="mod" />}
        {screen === 'style-lounge' && <DirectoryScreen key="style-lounge" brand="style-lounge" />}
        {screen === 'all' && <DirectoryScreen key="all" brand="all" />}
        {screen === 'quiz' && <QuizScreen />}
        {screen === 'results' && <ResultsScreen />}
        {screen === 'detail' && <ServiceDetailScreen key={serviceId ?? 'detail'} />}
        {screen === 'beauty-day' && <BeautyDayScreen />}
        {screen === 'beauty-edit' && <BeautyEditScreen />}
        {screen === 'transformations' && <TransformationGalleryScreen />}
      </main>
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
