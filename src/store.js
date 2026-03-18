import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      // Quiz State
      quizAnswers: {},
      quizStep: 0,
      setQuizAnswer: (questionId, answer) => 
        set((state) => ({ quizAnswers: { ...state.quizAnswers, [questionId]: answer } })),
      setQuizStep: (step) => set({ quizStep: step }),
      resetQuiz: () => set({ quizAnswers: {}, quizStep: 0 }),

      // Diary State
      diaryEntries: [],
      addDiaryEntry: (entry) => 
        set((state) => ({ diaryEntries: [...state.diaryEntries, { ...entry, id: Date.now() }] })),
      deleteDiaryEntry: (id) => 
        set((state) => ({ diaryEntries: state.diaryEntries.filter(e => e.id !== id) })),

      // Logic to calculate results (simplified)
      getResults: () => {
        const answers = get().quizAnswers;
        const scores = {
          lactose: 0,
          gluten: 0,
          sibo: 0,
          sii: 0,
          fodmap: 0
        };

        // Example scoring logic
        if (answers.q5 === 'Sintomas intensos (diarreia, dor)') scores.lactose += 4;
        if (answers.q5 === 'Inchaço e gases moderados') scores.lactose += 2;
        
        if (answers.q6 === 'Sintomas intensos e frequentes') { scores.gluten += 4; scores.sibo += 2; }
        if (answers.q1 === 'Sempre (diariamente, especialmente após refeições)') { scores.sibo += 3; scores.sii += 2; }
        if (answers.q7 === 'Sempre') scores.fodmap += 4;
        if (answers.q4 === 'Alternância entre diarreia e constipação') scores.sii += 4;
        if (answers.q2 === '30 minutos após comer') scores.lactose += 2;
        if (answers.q2 === '1–2 horas após comer') scores.sibo += 2;

        return scores;
      }
    }),
    {
      name: 'gut-guide-storage',
    }
  )
)
