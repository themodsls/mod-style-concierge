import { quizQuestions } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'

export function QuizScreen() {
  const { quizStep, quizAnswers, setQuizAnswer, setQuizStep, goTo, goBack } = useConcierge()
  const question = quizQuestions[quizStep]
  const selected = quizAnswers[question.id]
  const progress = ((quizStep + 1) / quizQuestions.length) * 100

  const choose = (optionId: string) => {
    setQuizAnswer(question.id, optionId)
    window.setTimeout(() => {
      if (quizStep >= quizQuestions.length - 1) {
        goTo('results')
      } else {
        setQuizStep(quizStep + 1)
      }
    }, 180)
  }

  return (
    <div className="fade-up mx-auto max-w-[980px] px-5 py-10 md:px-8">
      <button type="button" onClick={goBack} className="text-link">
        Back
      </button>
      <p className="eyebrow mt-6">The Glow Finder Quiz</p>
      <h1 className="mt-2 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        A little discovery, one question at a time
      </h1>
      <div className="mt-6 h-px w-full bg-blush">
        <div className="h-px bg-charcoal transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-3 font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">
        Question {quizStep + 1} of {quizQuestions.length}
      </p>

      <h2 className="mt-8 font-display text-[1.7rem] leading-snug md:text-[2rem]">{question.prompt}</h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => choose(option.id)}
            className={`border-t pt-4 text-left ${
              selected === option.id ? 'border-charcoal' : 'border-blush'
            }`}
          >
            {option.photo ? (
              <div className="photo-frame">
                <img src={option.photo} alt="" />
              </div>
            ) : (
              <div className="flex min-h-[120px] items-center bg-white px-1 font-display text-4xl text-clay">
                {option.icon}
              </div>
            )}
            <p className="mt-3 font-nav text-sm uppercase tracking-[0.1em]">{option.label}</p>
            <p className="mt-1 font-body text-sm text-charcoal/75">{option.hint}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
