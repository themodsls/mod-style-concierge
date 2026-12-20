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
    <div className="fade-up mx-auto max-w-[1100px] px-4 py-5 md:px-6">
      <p className="font-nav text-xs uppercase tracking-[0.2em] text-gold">The Glow Finder Quiz</p>
      <h1 className="mt-1 font-display text-4xl text-charcoal">A little discovery, one question at a time</h1>
      <div className="mt-4 h-2 w-full bg-blush">
        <div className="h-2 bg-gold transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2 font-nav text-xs uppercase tracking-[0.16em] text-charcoal/70">
        Question {quizStep + 1} of {quizQuestions.length}
      </p>

      <h2 className="mt-5 font-serif text-3xl text-charcoal md:text-4xl">{question.prompt}</h2>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => choose(option.id)}
            className={`overflow-hidden border text-left ${
              selected === option.id ? 'border-gold bg-ivory' : 'border-nude bg-white'
            }`}
          >
            {option.photo ? (
              <div className="photo-frame">
                <img src={option.photo} alt="" />
              </div>
            ) : (
              <div className="flex min-h-[140px] items-center justify-center bg-ivory font-display text-5xl text-gold">
                {option.icon}
              </div>
            )}
            <div className="p-4">
              <p className="font-nav text-lg uppercase tracking-[0.08em] text-charcoal">
                {option.label}
              </p>
              <p className="mt-1 font-body text-sm text-charcoal/75">{option.hint}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={goBack}
          className="tap border border-tan px-5 font-nav text-xs uppercase tracking-[0.16em]"
        >
          Back
        </button>
      </div>
    </div>
  )
}
