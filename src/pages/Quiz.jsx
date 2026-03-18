import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { QUESTIONS } from '../data/quizQuestions'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

export default function Quiz() {
  const { quizStep, setQuizStep, quizAnswers, setQuizAnswer } = useStore()
  const navigate = useNavigate()

  const currentQuestion = QUESTIONS[quizStep]
  const progress = ((quizStep + 1) / QUESTIONS.length) * 100

  const handleSelect = (option) => {
    setQuizAnswer(currentQuestion.id, option)
    if (quizStep < QUESTIONS.length - 1) {
      setTimeout(() => setQuizStep(quizStep + 1), 300)
    } else {
      setTimeout(() => navigate('/resultado'), 400)
    }
  }

  const handleBack = () => {
    if (quizStep > 0) setQuizStep(quizStep - 1)
  }

  return (
    <div className="min-h-[80vh] py-12 px-6 bg-creme-areia flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-bold text-verde-sage uppercase tracking-widest leading-none">Questão {quizStep + 1} de {QUESTIONS.length}</span>
            <span className="text-sm font-bold text-texto-suave">{Math.round(progress)}% Completo</span>
          </div>
          <div className="h-3 w-full bg-branco-leite rounded-full overflow-hidden border border-borda-suave">
            <motion.div 
              className="h-full bg-verde-sage"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={quizStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-branco-leite p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-borda-suave"
          >
            <h2 className="text-3xl md:text-4xl mb-10 leading-tight">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(option)}
                  className={`group w-full p-6 text-left rounded-2xl border-2 transition-all flex items-center justify-between text-lg font-medium
                    ${quizAnswers[currentQuestion.id] === option 
                      ? 'border-verde-sage bg-verde-menta/30 text-texto-principal shadow-md' 
                      : 'border-borda-suave bg-white hover:border-verde-sage/50 hover:bg-creme-areia text-texto-suave'}
                  `}
                >
                  <span>{option}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${quizAnswers[currentQuestion.id] === option ? 'bg-verde-sage border-verde-sage' : 'border-borda-suave group-hover:border-verde-sage/50'}
                  `}>
                    {quizAnswers[currentQuestion.id] === option && <Check size={14} className="text-white" />}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between items-center px-4">
          <button
            onClick={handleBack}
            disabled={quizStep === 0}
            className="flex items-center gap-2 font-bold text-texto-suave hover:text-verde-sage disabled:opacity-30 transition-colors"
          >
            <ArrowLeft size={20} />
            Anterior
          </button>
          
          <p className="text-xs text-texto-suave italic max-w-[200px] text-right">
            Suas respostas são privadas e ficam salvas apenas no seu navegador.
          </p>
        </div>
      </div>
    </div>
  )
}
