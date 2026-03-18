import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  { q: "Qual a diferença entre intolerância e alergia alimentar?", a: "A intolerância é uma dificuldade de digestão ou absorção (sistema digestivo), enquanto a alergia é uma resposta imunológica (sistema de defesa) que pode ser grave." },
  { q: "Posso me auto-diagnosticar com este guia?", a: "Não. Este guia é educativo. O diagnóstico exige exames específicos e avaliação de um médico qualificado." },
  { q: "A dieta Low-FODMAP é para sempre?", a: "Não. É um protocolo temporário (2-6 semanas) para acalmar o intestino, seguido de uma reintrodução sistemática para identificar tolerâncias." },
  { q: "SIBO tem cura?", a: "Sim. O tratamento geralmente envolve antibióticos específicos (como Rifaximina) e mudanças na dieta e estilo de vida para evitar recidivas." },
  { q: "SII é uma doença grave?", a: "Embora cause muito sofrimento e impacto na qualidade de vida, a SII é considerada uma condição funcional, o que significa que não causa danos permanentes aos tecidos intestinais." },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-24 px-6 bg-branco-leite">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-12 text-center font-lora">Perguntas frequentes</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-borda-suave">
              <button
                className="w-full py-6 flex justify-between items-center text-left gap-4 group"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-lg md:text-xl font-bold text-texto-principal group-hover:text-verde-sage transition-colors">{faq.q}</span>
                {openIndex === i ? <Minus size={20} className="text-verde-sage" /> : <Plus size={20} className="text-verde-sage" />}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-texto-suave leading-relaxed text-lg font-medium">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
