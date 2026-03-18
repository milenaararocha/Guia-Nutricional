import React from 'react'
import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-branco-leite/80 backdrop-blur-md sticky top-0 z-50 py-4 px-6 border-b border-borda-suave">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-lora font-bold text-texto-principal">
          <Leaf className="text-verde-sage" size={28} />
          <span>GutGuide</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 font-dm-sans font-semibold text-texto-suave">
          <Link to="/" className="hover:text-verde-sage transition-colors">Início</Link>
          <Link to="/quiz" className="hover:text-verde-sage transition-colors">Diagnóstico</Link>
          <Link to="/diario" className="hover:text-verde-sage transition-colors">Diário</Link>
        </div>

        <Link 
          to="/quiz" 
          className="bg-verde-sage text-branco-leite px-6 py-2 rounded-full font-dm-sans font-bold hover:bg-texto-principal transition-all shadow-sm"
        >
          Iniciar Quiz
        </Link>
      </div>
    </nav>
  )
}
