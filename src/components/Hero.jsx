import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const FloatIcon = ({ children, className, delay = 0 }) => (
  <motion.div
    className={`absolute text-4xl pointer-events-none select-none ${className}`}
    animate={{ 
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0]
    }}
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
  >
    {children}
  </motion.div>
)

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-creme-areia hero-texture px-6">
      {/* Floating Elements */}
      <FloatIcon className="bottom-20 right-[10%] text-6xl" delay={0}>🥦</FloatIcon>
      <FloatIcon className="top-20 left-[10%] text-5xl" delay={1}>🥕</FloatIcon>
      <FloatIcon className="bottom-40 left-[15%] text-5xl" delay={2}>🥑</FloatIcon>
      <FloatIcon className="top-40 right-[15%] text-4xl" delay={1.5}>🍋</FloatIcon>
      
      {/* Background Particles (Subtle) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-verde-sage"
            style={{
              width: Math.random() * 8 + 4 + 'px',
              height: Math.random() * 8 + 4 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-verde-menta text-texto-principal font-dm-sans font-bold text-sm mb-6 shadow-sm border border-verde-sage/20">
            🌿 Guia Nutricional Interativo
          </span>
          
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
            Seu intestino fala.<br />
            <span className="text-verde-sage">Aprenda a ouvi-lo.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-texto-suave mb-10 max-w-2xl mx-auto leading-relaxed">
            Identifique intolerâncias, reduza o inchaço e retome o prazer de comer bem — sem abrir mão da sua qualidade de vida.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/quiz"
              className="bg-verde-sage text-branco-leite px-8 py-4 rounded-full font-dm-sans font-bold text-lg hover:bg-texto-principal transition-all shadow-lg flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Iniciar meu diagnóstico
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button 
              onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full font-dm-sans font-bold text-lg border-2 border-verde-sage text-verde-sage hover:bg-verde-menta transition-all w-full sm:w-auto"
            >
              Explorar o guia
            </button>
          </div>

          <p className="mt-8 text-texto-suave text-sm flex items-center justify-center gap-2">
            <span className="text-lg">⚕️</span> Este guia é educativo. Sempre consulte um médico especializado.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
