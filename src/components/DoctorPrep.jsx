import React from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, MessageCircle, FileText, UserPlus, Check, Copy } from 'lucide-react'

const STEPS = [
  {
    icon: ClipboardList,
    title: "Antes da consulta",
    content: ["Anote todos os sintomas", "Registre 7 dias de diário alimentar", "Liste medicamentos e suplementos", "Anote o histórico familiar"]
  },
  {
    icon: MessageCircle,
    title: "Perguntas para fazer",
    questions: [
      "Quais exames recomendados para glúten?",
      "Tenho sintomas de SIBO — como investigar?",
      "Existe indicação para Low-FODMAP?",
      "Existe exame genético para lactose?"
    ]
  },
  {
    icon: FileText,
    title: "Exames a solicitar",
    content: ["Anti-tTG IgA (Glúten)", "Teste respiratório H2 (Lactose/SIBO)", "Biópsia duodenal", "Calprotectina fecal (SII)"]
  },
  {
    icon: UserPlus,
    title: "Especialistas indicados",
    content: ["Gastroenterologista", "Nutrólogo", "Nutricionista Intestinal", "Proctologista"]
  }
]

export default function DoctorPrep() {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Pergunta copiada!')
  }

  return (
    <section className="py-24 px-6 bg-creme-areia">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Prepare-se para sua consulta</h2>
          <p className="text-texto-suave text-lg font-medium">Maximize o tempo com seu médico tendo todas as informações em mãos.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] bg-branco-leite border border-borda-suave shadow-sm flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-verde-sage/10 text-verde-sage flex items-center justify-center mb-6">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl mb-4 h-12 flex items-center">{step.title}</h3>
              
              <ul className="space-y-3 flex-grow">
                {step.content && step.content.map((c, j) => (
                  <li key={j} className="flex gap-2 text-sm text-texto-suave font-medium">
                    <Check size={14} className="text-verde-sage shrink-0 mt-1" />
                    <span>{c}</span>
                  </li>
                ))}
                {step.questions && step.questions.map((q, j) => (
                  <li key={j} className="group relative">
                    <button 
                      onClick={() => copyToClipboard(q)}
                      className="w-full text-left p-3 rounded-lg bg-creme-areia text-xs font-bold text-texto-suave hover:bg-verde-menta transition-all flex justify-between items-center"
                    >
                      <span>"{q}"</span>
                      <Copy size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-amarelo-mel border-2 border-borda-suave text-center">
          <p className="font-dm-sans font-bold text-texto-principal text-lg">
            ⚕️ Lembre-se: O diagnóstico final é clínico e deve ser feito por um profissional de saúde qualificado.
          </p>
        </div>
      </div>
    </section>
  )
}
