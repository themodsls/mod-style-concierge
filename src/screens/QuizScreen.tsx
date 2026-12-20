import { quizQuestions } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'

export function QuizScreen() {
  const { quizStep, quizAnswers, setQuizAnswer, setQuizStep, goTo, goBack } = useConcierge()
  const question = quizQuestions[quizStep]
  const selected = quizAnswers[question.id]
  const groups = [...new Set(question.options.map((option) => option.group).filter(Boolean))]

  const choose = (optionId: string) => {
    setQuizAnswer(question.id, optionId)
    window.setTimeout(() => {
      if (quizStep >= quizQuestions.length - 1) {
        goTo('results')
      } else {
        setQuizStep(quizStep + 1)
      }
    }, 160)
  }

  const renderOption = (option: (typeof question.options)[number]) => (
    <button
      key={option.id}
      type="button"
      onClick={() => choose(option.id)}
      className={`flex w-full items-start justify-between gap-4 border-t px-0 py-4 text-left ${
        selected === option.id ? 'border-charcoal' : 'border-blush'
      }`}
    >
      <span>
        <span className="block font-display text-[1.35rem] leading-snug">{option.label}</span>
        <span className="mt-1 block font-body text-sm leading-relaxed text-charcoal/75">
          {option.hint}
        </span>
      </span>
      <span className="mt-1 font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">Choose</span>
    </button>
  )

  return (
    <div className="fade-up mx-auto max-w-[820px] px-5 py-10 md:px-8 md:py-14">
      <button type="button" onClick={goBack} className="text-link">
        Back
      </button>
      <p className="eyebrow mt-8">Glow Finder · Not sure where to start?</p>
      <h1 className="mt-3 font-display text-[2.15rem] leading-[1.1] md:text-[3rem]">
        {question.prompt}
      </h1>
      <p className="mt-4 font-body text-base leading-relaxed text-charcoal/80">
        {quizStep === 0
          ? 'Pick the everyday concern that sounds most like you. You do not need to know the treatment name.'
          : 'This step is optional. It only changes the order of the suggestions.'}
      </p>
      <p className="mt-6 font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">
        Step {quizStep + 1} of {quizQuestions.length}
      </p>

      {groups.length > 0 ? (
        groups.map((group) => (
          <section key={group} className="mt-8">
            <h2 className="font-nav text-[11px] uppercase tracking-[0.18em] text-taupe">{group}</h2>
            <div className="mt-2 border-b border-blush">
              {question.options.filter((option) => option.group === group).map(renderOption)}
            </div>
          </section>
        ))
      ) : (
        <div className="mt-8 border-b border-blush">{question.options.map(renderOption)}</div>
      )}
    </div>
  )
}
