import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { INTOLERANCES } from '../data/constants'
import { Download, Share2, RotateCcw, AlertTriangle, CheckCircle2, ChevronRight, Stethoscope } from 'lucide-react'

const ScoreBar = ({ label, score, color }) => {
  const percentage = Math.min((score / 10) * 100, 100)
  const status = score >= 7 ? 'Alto' : score >= 4 ? 'Moderado' : 'Baixo'
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-texto-principal">
        <span>{label}</span>
        <span className={score >= 7 ? 'text-red-600' : score >= 4 ? 'text-orange-600' : 'text-verde-sage'}>
          {status}
        </span>
      </div>
      <div className="h-4 w-full bg-creme-areia rounded-full overflow-hidden border border-borda-suave shadow-inner">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export default function Result() {
  const { getResults, resetQuiz } = useStore()
  const navigate = useNavigate()
  const scores = getResults()
  
  const today = new Date().toLocaleDateString('pt-BR')

  const handleReset = () => {
    resetQuiz()
    navigate('/quiz')
  }

  const handleShare = async () => {
    const text = `Meu Perfil GutGuide:
Lactose: ${scores.lactose}/10
Glúten/SIBO: ${scores.gluten + scores.sibo / 2}/10
FODMAPs: ${scores.fodmap}/10
SII: ${scores.sii}/10

Descubra o seu também em GutGuide!`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Meu Perfil GutGuide',
          text: text,
          url: window.location.origin,
        })
      } catch (err) {
        console.error('Erro ao compartilhar:', err)
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(text)
      alert('Relatório copiado para a área de transferência!')
    }
  }

  // Derived recommendations
  const getExams = () => {
    const exams = []
    if (scores.lactose >= 4) exams.push("Teste respiratório de H2 com lactose")
    if (scores.gluten >= 4) exams.push("Anti-tTG IgA, IgG e biópsia duodenal")
    if (scores.sibo >= 4) exams.push("Teste respiratório H2/CH4 (Sibo)")
    if (scores.sii >= 4) exams.push("Calprotectina fecal e Critérios Roma IV")
    if (scores.fodmap >= 4) exams.push("Diário alimentar supervisionado (Low-FODMAP)")
    return exams
  }

  return (
    <div className="min-h-screen py-16 px-6 bg-creme-areia">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-branco-leite rounded-[3rem] shadow-2xl overflow-hidden border border-borda-suave"
        >
          {/* Header */}
          <div className="bg-verde-menta p-10 border-b border-verde-sage/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-verde-sage opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-verde-sage text-sm font-bold uppercase tracking-widest mb-2 block">Relatório Personalizado</span>
                <h1 className="text-4xl font-lora">Seu Perfil GutGuide</h1>
                <p className="text-texto-suave mt-1">Gerado em {today}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-3 rounded-full bg-white text-texto-principal hover:shadow-md transition-all"><Download size={20} /></button>
                <button 
                  onClick={handleShare}
                  className="p-3 rounded-full bg-white text-texto-principal hover:shadow-md transition-all"
                >
                  <Share2 size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="p-10 space-y-12">
            {/* Risk Profile */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-amarelo-mel flex items-center justify-center text-yellow-700 shadow-sm">
                  <AlertTriangle size={24} />
                </div>
                <h2 className="text-2xl">Perfil de Risco Identificado</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-creme-areia/50 p-8 rounded-3xl border border-borda-suave shadow-inner">
                <ScoreBar label="Lactose" score={scores.lactose} color="#A5C8A0" />
                <ScoreBar label="Glúten / SIBO" score={scores.gluten + scores.sibo / 2} color="#FFF3C4" />
                <ScoreBar label="FODMAPs" score={scores.fodmap} color="#F9D0D0" />
                <ScoreBar label="SII (Irritabilidade)" score={scores.sii} color="#D0E8FF" />
              </div>
            </section>

            {/* Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-lilás-névoa flex items-center justify-center text-purple-700 shadow-sm">
                    <Stethoscope size={24} />
                  </div>
                  <h3 className="text-xl">Exames Recomendados</h3>
                </div>
                <ul className="space-y-3">
                  {getExams().map((exam, i) => (
                    <li key={i} className="flex gap-3 p-4 rounded-2xl bg-white border border-borda-suave text-sm font-medium text-texto-principal group shadow-sm hover:shadow-md transition-all">
                      <CheckCircle2 size={18} className="text-verde-sage shrink-0" />
                      {exam}
                    </li>
                  ))}
                  {getExams().length === 0 && <li className="text-texto-suave italic">Continue monitorando seus sintomas e faça o diário alimentar.</li>}
                </ul>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pêssego-suave flex items-center justify-center text-orange-700 shadow-sm">
                    <ChevronRight size={24} />
                  </div>
                  <h3 className="text-xl">Próximos Passos</h3>
                </div>
                <div className="space-y-3">
                  {[
                    "Inicie o Diário Alimentar hoje",
                    "Agende um Gastroenterologista",
                    "Apresente este relatório na consulta",
                    "Evite automedicação"
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-creme-areia text-sm font-bold text-texto-suave border border-transparent hover:border-verde-sage/30 transition-all">
                      <span className="w-6 h-6 rounded-full bg-verde-sage text-white text-[10px] flex items-center justify-center shrink-0">{i + 1}</span>
                      {step}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Medical Disclaimer */}
            <div className="p-8 rounded-[2rem] bg-amarelo-mel border-2 border-[#F0C040] flex gap-6 items-start">
              <div className="p-3 rounded-2xl bg-white text-[#5A4000] shadow-sm"><AlertTriangle size={28} /></div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#5A4000]">Aviso Médico Obrigatório</h4>
                <p className="text-sm text-[#5A4000] leading-relaxed font-medium">
                  Este relatório é baseado em suas respostas e tem fins meramente informativos. <strong>Não constitui diagnóstico médico.</strong> As sugestões aqui contidas devem ser discutidas com um profissional de saúde qualificado antes de qualquer intervenção clínica ou nutricional.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8 justify-center">
              <button 
                onClick={() => navigate('/diario')}
                className="bg-verde-sage text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-xl transition-all shadow-lg flex items-center gap-2 group"
              >
                Abrir Diário Alimentar
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={handleReset}
                className="bg-branco-leite text-texto-principal border-2 border-borda-suave px-10 py-5 rounded-full font-bold text-lg hover:bg-creme-areia transition-all flex items-center gap-2 justify-center"
              >
                <RotateCcw size={20} />
                Refazer Quiz
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
