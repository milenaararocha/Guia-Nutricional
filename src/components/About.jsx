import React from 'react'
import { motion } from 'framer-motion'
import { Stethoscope, CheckCircle, Search, Wind, Heart } from 'lucide-react'

export default function About() {
  const points = [
    { icon: Search, text: "Identificar sintomas e gatilhos" },
    { icon: Wind, text: "Mapear alimentos fermentáveis" },
    { icon: Heart, text: "Reduzir desconforto diário" },
    { icon: Stethoscope, text: "Orientar a busca por diagnóstico" },
  ]

  return (
    <section id="about" className="py-24 px-6 bg-creme-areia overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6">O que é este guia?</h2>
          <p className="text-texto-suave text-xl leading-relaxed mb-8">
            O GutGuide nasceu para ser seu primeiro passo na jornada de recuperação da saúde intestinal. 
            Nossa missão é democratizar a informação qualificada de forma empática e interativa.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((p, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-branco-leite border border-borda-suave shadow-sm">
                <div className="p-2 rounded-xl bg-verde-menta text-verde-sage">
                  <p.icon size={24} />
                </div>
                <span className="font-dm-sans font-bold text-texto-principal text-sm">{p.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="p-10 rounded-[3rem] bg-amarelo-mel border-4 border-[#F0C040] shadow-2xl relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-white text-[#5A4000] shadow-md">
                <Stethoscope size={32} />
              </div>
              <h3 className="text-3xl font-lora font-bold text-[#5A4000]">Aviso importante</h3>
            </div>
            <p className="text-[#5A4000] text-lg leading-relaxed font-medium">
              As informações aqui apresentadas têm caráter exclusivamente educativo 
              e não substituem a consulta com um gastroenterologista, nutrólogo ou nutricionista. 
              Sempre busque orientação médica para diagnóstico e tratamento.
            </p>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-full h-full bg-verde-sage rounded-[3rem] -z-0 opacity-20 rotate-3"></div>
        </motion.div>
      </div>
    </section>
  )
}
