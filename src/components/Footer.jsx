import React from 'react'
import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-branco-leite border-t border-borda-suave py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-2xl font-lora font-bold text-texto-principal">
            <Leaf className="text-verde-sage" size={28} />
            <span>GutGuide</span>
          </div>
          <p className="text-texto-suave italic">
            "Informação que transforma a sua relação com a comida."
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-dm-sans font-bold text-texto-principal uppercase tracking-wider text-sm">Navegação</h4>
          <nav className="flex flex-col gap-2 text-texto-suave font-medium">
            <Link to="/" className="hover:text-verde-sage transition-colors">Sobre o guia</Link>
            <Link to="/" className="hover:text-verde-sage transition-colors">Tipos de intolerância</Link>
            <Link to="/quiz" className="hover:text-verde-sage transition-colors">Quiz diagnóstico</Link>
            <Link to="/diario" className="hover:text-verde-sage transition-colors">Diário alimentar</Link>
          </nav>
        </div>

        <div className="space-y-4">
          <h4 className="font-dm-sans font-bold text-texto-principal uppercase tracking-wider text-sm">Aviso Legal</h4>
          <p className="text-xs text-texto-suave leading-relaxed">
            Este guia tem fins exclusivamente educativos. As informações aqui contidas não constituem aconselhamento médico, diagnóstico ou tratamento. Sempre consulte um profissional de saúde qualificado antes de fazer mudanças na sua dieta ou estilo de vida.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-borda-suave text-center space-y-4">
        <p className="text-sm text-texto-suave font-medium">
          © 2025 GutGuide — Feito com 💚 para quem quer viver melhor
        </p>
        <div className="text-xs text-texto-suave/60 leading-relaxed font-medium">
          <p>Material desenvolvido no código sem fronteiras:</p>
          <p>Desenvolvimento web com IA.</p>
          <p>Instrutor: Eliakim Rocha</p>
          <p>Data: 18/03/2026)</p>
        </div>
      </div>
    </footer>
  )
}
