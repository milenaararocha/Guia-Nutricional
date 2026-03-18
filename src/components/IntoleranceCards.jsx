import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, AlertCircle } from 'lucide-react'
import { INTOLERANCES } from '../data/constants'

export default function IntoleranceCards() {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <section className="py-24 px-6 bg-branco-leite">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Conheça as principais condições</h2>
          <p className="text-texto-suave text-lg max-w-2xl mx-auto font-medium">
            Entenda o que cada uma significa e como elas podem estar afetando o seu dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTOLERANCES.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="rounded-3xl border border-borda-suave overflow-hidden transition-all h-fit"
              style={{ backgroundColor: item.color }}
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(45,59,42,0.1)' }}
            >
              <div 
                className="p-8 cursor-pointer flex flex-col gap-4"
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              >
                <div className="flex justify-between items-start">
                  <span className="text-5xl">{item.icon}</span>
                  <motion.div
                    animate={{ rotate: expandedId === item.id ? 180 : 0 }}
                  >
                    <ChevronDown className="text-texto-principal" />
                  </motion.div>
                </div>
                
                <h3 className="text-2xl mt-2">{item.title}</h3>
                <p className="text-texto-suave font-medium leading-snug">
                  {item.summary}
                </p>

                {item.badge && (
                  <span className={`inline-block w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-opacity-20 ${
                    item.badgeColor === 'red' ? 'bg-red-500 text-red-700' : 
                    item.badgeColor === 'purple' ? 'bg-purple-500 text-purple-700' :
                    'bg-blue-500 text-blue-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </div>

              <AnimatePresence>
                {expandedId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white/50 backdrop-blur-sm"
                  >
                    <div className="px-8 pb-8 pt-4 space-y-6">
                      <div className="space-y-2">
                        <h4 className="font-bold text-sm uppercase text-texto-suave tracking-widest">Sintomas Principais</h4>
                        <ul className="list-disc list-inside text-texto-principal space-y-1">
                          {item.symptoms.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold text-sm uppercase text-texto-suave tracking-widest">Alimentos Gatilho</h4>
                        <div className="flex flex-wrap gap-2">
                          {item.triggers.map((t, i) => (
                            <span key={i} className="px-3 py-1 rounded-lg bg-texto-principal/5 text-xs font-semibold">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-white space-y-2 border border-borda-suave">
                        <p className="text-sm font-bold text-texto-principal">💡 Dica de redução</p>
                        <p className="text-sm text-texto-suave italic">{item.tips}</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-bold text-texto-principal flex items-center gap-2">
                          <AlertCircle size={16} className="text-verde-sage" />
                          Exame indicado
                        </p>
                        <p className="text-sm text-texto-suave">{item.exams}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
