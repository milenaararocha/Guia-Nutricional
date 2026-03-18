import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import { Plus, Trash2, Calendar, Clock, AlertCircle, TrendingDown, Info, Save, ChevronRight, PieChart } from 'lucide-react'

const INTENSITY_COLORS = ["#C8E6C9", "#FFF3BB", "#FFD5B0", "#F9AFAF", "#F97F7F"]
const INTENSITY_LABELS = ["Nenhum", "Leve", "Moderado", "Intenso", "Muito Intenso"]

export default function Diary() {
  const { diaryEntries, addDiaryEntry, deleteDiaryEntry } = useStore()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [meal, setMeal] = useState('')
  const [symptom, setSymptom] = useState('')
  const [intensity, setIntensity] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!meal) return
    
    addDiaryEntry({
      meal,
      symptom,
      intensity,
      timestamp: new Date().toISOString()
    })
    
    setMeal('')
    setSymptom('')
    setIntensity(1)
    setIsFormOpen(false)
  }

  const getAnalysis = () => {
    if (diaryEntries.length < 3) return null
    const patterns = {}
    diaryEntries.forEach(entry => {
      if (entry.intensity >= 3) {
        const words = entry.meal.toLowerCase().split(/[ ,]+/)
        words.forEach(word => {
          if (word.length > 3) patterns[word] = (patterns[word] || 0) + 1
        })
      }
    })
    return Object.entries(patterns).sort((a,b) => b[1] - a[1]).slice(0, 3)
  }

  const analysis = getAnalysis()

  return (
    <div className="min-h-screen py-16 px-6 bg-creme-areia">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-lora mb-2">Diário GutGuide</h1>
            <p className="text-texto-suave font-medium">Rastreie seus sintomas e descubra padrões.</p>
          </div>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="bg-verde-sage text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            Nova Refeição
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Analysis Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-8 rounded-[2rem] bg-verde-menta border border-verde-sage/20 shadow-sm">
              <div className="flex items-center gap-3 mb-6 font-bold text-texto-principal">
                <TrendingDown className="text-verde-sage" />
                <span>Análise de Padrões</span>
              </div>
              
              {analysis && analysis.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm font-medium text-texto-suave">Alimentos frequentes em registros de desconforto:</p>
                  {analysis.map(([word, count]) => (
                    <div key={word} className="flex justify-between items-center p-3 rounded-xl bg-white/60 border border-verde-sage/10">
                      <span className="font-bold capitalize">{word}</span>
                      <span className="text-xs font-bold text-red-500">{count}x associado</span>
                    </div>
                  ))}
                  <div className="p-4 rounded-2xl bg-white border border-borda-suave mt-4">
                    <p className="text-[10px] text-texto-suave uppercase tracking-widest font-bold mb-1">Status</p>
                    <p className="text-xs font-bold text-verde-sage">Coleta de dados em progresso...</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <PieChart size={40} className="mx-auto text-verde-sage opacity-20 mb-4" />
                  <p className="text-xs text-texto-suave font-medium">Continue registrando para ver uma análise detalhada.</p>
                </div>
              )}
            </div>

            <div className="p-8 rounded-[2rem] bg-branco-leite border border-borda-suave shadow-sm flex gap-4">
              <Info className="text-yellow-600 shrink-0" size={20} />
              <p className="text-xs leading-relaxed text-texto-suave font-medium">
                <strong>Dica:</strong> Registre tudo, até os temperos. Muitas vezes o gatilho está no alho ou cebola do preparo.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {diaryEntries.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-borda-suave rounded-[3rem] text-center p-8">
                <Calendar className="text-verde-sage opacity-20 mb-6" size={64} />
                <h3 className="text-2xl font-lora mb-2">Nenhum registro ainda</h3>
                <p className="text-texto-suave mb-8 max-w-xs">Comece a registrar suas refeições para identificar seus gatilhos.</p>
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="bg-creme-areia text-verde-sage font-bold px-8 py-3 rounded-full border border-verde-sage"
                >
                  Criar primeiro log
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {diaryEntries.slice().reverse().map((entry) => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="group bg-branco-leite p-6 rounded-[2rem] border border-borda-suave shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                    style={{ borderLeft: `8px solid ${INTENSITY_COLORS[entry.intensity - 1]}` }}
                  >
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-texto-suave uppercase tracking-widest flex items-center gap-1">
                          <Clock size={12} />
                          {new Date(entry.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="text-[10px] font-bold py-0.5 px-2 rounded-full uppercase tracking-widest bg-creme-areia">
                          {new Date(entry.timestamp).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold mb-1">{entry.meal}</h4>
                      {entry.symptom && (
                        <p className="text-texto-suave font-medium flex items-center gap-2">
                          <AlertCircle size={14} className="text-red-400" />
                          {entry.symptom}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-[10px] font-bold text-texto-suave uppercase">Intensidade:</span>
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(v => (
                            <div key={v} className={`w-3 h-3 rounded-full ${v <= entry.intensity ? 'bg-verde-sage' : 'bg-creme-areia'}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-texto-suave ml-2">{INTENSITY_LABELS[entry.intensity - 1]}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteDiaryEntry(entry.id)}
                      className="p-2 text-texto-suave opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Form */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-texto-principal/40 backdrop-blur-sm"
                onClick={() => setIsFormOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-branco-leite w-full max-w-lg rounded-[3rem] shadow-2xl relative z-10 overflow-hidden border border-borda-suave"
              >
                <form onSubmit={handleSubmit} className="p-10 space-y-8">
                  <div className="text-center">
                    <h3 className="text-3xl font-lora mb-2">Registrar Refeição</h3>
                    <p className="text-texto-suave font-medium">O que você consumiu e como se sentiu?</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-texto-suave uppercase tracking-widest pl-2">Alimentos consumidos</label>
                      <input 
                        required
                        type="text" 
                        value={meal}
                        onChange={(e) => setMeal(e.target.value)}
                        placeholder="Ex: Frango grelhado, brócolis e arroz..."
                        className="w-full p-4 rounded-2xl bg-creme-areia border-none focus:ring-2 focus:ring-verde-sage outline-none font-medium"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-texto-suave uppercase tracking-widest pl-2">Sintomas (opcional)</label>
                      <input 
                        type="text" 
                        value={symptom}
                        onChange={(e) => setSymptom(e.target.value)}
                        placeholder="Ex: Inchaço, gases, dor..."
                        className="w-full p-4 rounded-2xl bg-creme-areia border-none focus:ring-2 focus:ring-verde-sage outline-none font-medium"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-bold text-texto-suave uppercase tracking-widest pl-2 block">Intensidade do desconforto</label>
                      <div className="flex justify-between gap-2">
                        {[1, 2, 3, 4, 5].map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setIntensity(v)}
                            className={`flex-grow h-12 rounded-xl font-bold transition-all border-2 
                              ${intensity === v 
                                ? 'bg-verde-sage text-white border-verde-sage shadow-md' 
                                : 'bg-creme-areia text-texto-suave border-transparent hover:bg-verde-menta'}`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                      <p className="text-center text-xs font-bold text-texto-suave uppercase tracking-widest">
                        {INTENSITY_LABELS[intensity - 1]}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setIsFormOpen(false)}
                      className="flex-grow py-4 rounded-2xl font-bold bg-creme-areia text-texto-suave hover:bg-borda-suave transition-all"
                    >
                      Cancelar
                    </button>
                    <button 
                      type="submit"
                      className="flex-grow py-4 rounded-2xl font-bold bg-verde-sage text-white hover:bg-texto-principal shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Save size={20} />
                      Salvar registro
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
