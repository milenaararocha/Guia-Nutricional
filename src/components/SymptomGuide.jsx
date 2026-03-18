import React from 'react'
import { motion } from 'framer-motion'
import { Droplet, Utensils, Zap, Activity, Navigation, BookOpen } from 'lucide-react'

const TIP_CARDS = [
  { icon: Droplet, title: "Hidratação estratégica", text: "Evite beber durante as refeições. Prefira água morna com limão em jejum e chás digestivos de hortelã ou gengibre." },
  { icon: Utensils, title: "Dieta de Eliminação", text: "Protocolo Low-FODMAP básico (2 semanas) com reintrodução gradual para descobrir seus limites individuais." },
  { icon: Zap, title: "Mindful Eating", text: "Mastigue 20-30 vezes por mordida. O estresse inibe a digestão; procure um ambiente calmo para suas refeições." },
  { icon: Activity, title: "Probióticos & Saúde", text: "Kefir e kombucha ajudam alguns, mas em SIBO podem causar mais inchaço. Consulte um especialista antes de suplementar." },
  { icon: Navigation, title: "Movimento Consciente", text: "Caminhadas leves de 15min após comer e posturas de Yoga como o 'Gato' ajudam a mobilidade intestinal." },
  { icon: BookOpen, title: "Registro de Padrões", text: "Use nosso diário alimentar para anotar horários, emoções e sintomas. Esses dados são ouro para o seu médico." },
]

export default function SymptomGuide() {
  return (
    <section className="py-24 px-6 bg-creme-areia">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl mb-4">Como aliviar o desconforto hoje</h2>
        <p className="text-texto-suave text-lg font-medium max-w-2xl mx-auto">Pequenas mudanças de hábito que podem trazer grandes resultados na sua digestão.</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TIP_CARDS.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-3xl bg-branco-leite border border-borda-suave shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 rounded-2xl bg-verde-menta flex items-center justify-center text-verde-sage mb-6 group-hover:scale-110 transition-transform">
              <tip.icon size={28} />
            </div>
            <h3 className="text-2xl mb-4">{tip.title}</h3>
            <p className="text-texto-suave leading-relaxed">{tip.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
