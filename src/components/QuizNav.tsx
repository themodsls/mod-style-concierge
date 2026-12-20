import { useConcierge } from '../context/ConciergeContext'

export function QuizNav() {
  const { goBack, startQuiz } = useConcierge()

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <button type="button" onClick={goBack} className="text-link">
        Back
      </button>
      <button type="button" onClick={() => startQuiz()} className="text-link">
        Start over
      </button>
      <button type="button" onClick={() => startQuiz()} className="text-link">
        Switch between Hair & Skin
      </button>
    </div>
  )
}
