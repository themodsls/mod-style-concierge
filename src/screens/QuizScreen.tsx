import { QuizNav } from '../components/QuizNav'
import { SkinHairQualifier } from '../components/SkinHairQualifier'
import { TransformationCard } from '../components/TransformationCard'
import { questionsForPath, QUIZ_TITLE } from '../data/quiz'
import { useConcierge } from '../context/ConciergeContext'

export function QuizScreen() {
  const { quizStep, quizAnswers, setQuizAnswer, setQuizStep, goTo, startQuiz } = useConcierge()
  const questions = questionsForPath(quizAnswers.path)
  const question = questions[Math.min(quizStep, questions.length - 1)]
  const selected = quizAnswers[question.id]
  const pathLabel = quizAnswers.path === 'hair' ? 'Hair' : quizAnswers.path === 'skin' ? 'Skin' : null
  const isSkinGoals = question.id === 'skin-goal'
  const isHairPath = quizAnswers.path === 'hair'
  const bandClass = isHairPath ? 'bg-terrazzo' : quizAnswers.path === 'skin' ? 'bg-linen' : 'bg-ivory'
  const cardClass = isHairPath ? 'border-walnut bg-ivory' : 'border-brick bg-plaster'

  const choose = (optionId: string) => {
    if (question.id === 'path' && (optionId === 'skin' || optionId === 'hair')) {
      startQuiz(optionId)
      return
    }

    setQuizAnswer(question.id, optionId)
    window.setTimeout(() => {
      if (question.id === 'skin-goal' && optionId === 'consult') {
        goTo('results')
      } else if (quizStep >= questions.length - 1) {
        goTo('results')
      } else {
        setQuizStep(quizStep + 1)
      }
    }, 160)
  }

  return (
    <div className={`fade-up ${bandClass}`}>
    <div
      className={`mx-auto px-5 md:px-8 ${
        isSkinGoals ? 'max-w-[1080px] py-5 md:py-5' : 'max-w-[820px] py-10 md:py-14'
      }`}
    >
      <QuizNav />
      <p className={`eyebrow ${isSkinGoals ? 'mt-4' : 'mt-8'}`}>
        {QUIZ_TITLE}
        {pathLabel ? ` · ${pathLabel}` : ''}
      </p>
      <h1
        className={`mt-3 font-display font-bold leading-[1.1] ${
          isSkinGoals ? 'text-[1.85rem] md:text-[2.35rem]' : 'text-[2.15rem] md:text-[3rem]'
        }`}
      >
        {question.id === 'path' ? QUIZ_TITLE : question.prompt}
      </h1>
      <p className={`${isSkinGoals ? 'mt-2' : 'mt-4'} font-body text-base leading-relaxed text-charcoal/80`}>
        {question.id === 'path'
          ? 'Start with Skin at The MOD Medspa or Hair at The Style Lounge Salon. A few short questions follow, in everyday words. This is never a medical assessment — just a friendlier way to find the menu.'
          : 'Pick the option that sounds most like you. You do not need to know the treatment name, and you will not be graded.'}
      </p>
      <p className={`${isSkinGoals ? 'mt-3' : 'mt-6'} font-nav text-[11px] uppercase tracking-[0.16em] ${isHairPath ? 'text-walnut' : 'text-brick'}`}>
        {question.id === 'path'
          ? 'Start with Skin or Hair'
          : `Question ${quizStep} of ${questions.length - 1}`}
      </p>

      {question.id === 'path' ? (
        <div className="mt-8">
          <h2 className="font-display text-[1.45rem] font-semibold leading-tight md:text-[1.7rem]">
            {question.prompt}
          </h2>
          <div className="mt-5">
            <SkinHairQualifier onChoose={choose} selected={selected} />
            <TransformationCard onOpen={() => goTo('treatment-plans')} />
          </div>
        </div>
      ) : isSkinGoals ? (
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {question.options.map((option) => {
            const isConsult = option.id === 'consult'
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => choose(option.id)}
                className={`border-l-4 px-4 py-3 text-left md:px-5 md:py-3 ${
                  isConsult ? 'md:col-span-2 border-brick bg-stone' : 'border-cognac bg-ivory'
                } ${selected === option.id ? 'ring-2 ring-brick' : ''}`}
              >
                <span className="block font-display text-[1.15rem] font-semibold leading-snug md:text-[1.25rem]">
                  {option.label}
                </span>
                <span className="mt-1 block font-body text-sm leading-relaxed text-charcoal/75">
                  {option.hint}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="mt-8 grid gap-3">
          {question.options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => choose(option.id)}
              className={`flex w-full items-start justify-between gap-4 border-l-4 px-4 py-4 text-left ${cardClass} ${
                selected === option.id ? 'ring-2 ring-charcoal' : ''
              }`}
            >
              <span>
                <span className="block font-display text-[1.35rem] font-semibold leading-snug">
                  {option.label}
                </span>
                <span className="mt-1 block font-body text-sm leading-relaxed text-charcoal/75">
                  {option.hint}
                </span>
              </span>
              <span className="mt-1 font-nav text-[11px] uppercase tracking-[0.16em] text-taupe">
                Choose
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
    </div>
  )
}
