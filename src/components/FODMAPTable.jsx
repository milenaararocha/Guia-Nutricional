import React, { useState } from 'react'
import { FODMAP_DATA } from '../data/constants'
import { Search, Filter } from 'lucide-react'

export default function FODMAPTable() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('Todos')

  const filteredData = FODMAP_DATA.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'Todos' || item.category === filter || (filter === 'Outros' && item.category === '—')
    return matchesSearch && matchesFilter
  })

  const categories = ['Todos', 'Frutanos', 'Frutose', 'Lactose', 'Galactanos', 'Polióis']

  return (
    <section className="py-24 px-6 bg-branco-leite">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl mb-4">Tabela FODMAPs Interativa</h2>
          <p className="text-texto-suave text-lg font-medium">Consulte rapidamente o nível de fermentação dos alimentos.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-texto-suave" size={20} />
            <input 
              type="text" 
              placeholder="Buscar alimento (ex: maçã, alho...)"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-creme-areia border-none focus:ring-2 focus:ring-verde-sage outline-none font-dm-sans"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-4 rounded-2xl font-bold whitespace-nowrap transition-all ${
                  filter === cat ? 'bg-verde-sage text-white shadow-md' : 'bg-creme-areia text-texto-suave hover:bg-verde-menta'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-creme-areia rounded-[2rem] overflow-hidden border border-borda-suave shadow-inner">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-verde-sage/10 text-texto-principal text-sm uppercase tracking-widest font-bold">
                  <th className="px-8 py-6">Alimento</th>
                  <th className="px-8 py-6">Categoria</th>
                  <th className="px-8 py-6 text-center">Nível</th>
                  <th className="px-8 py-6">Alternativa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borda-suave">
                {filteredData.map((item, i) => (
                  <tr key={i} className="hover:bg-white/50 transition-colors">
                    <td className="px-8 py-6 font-bold">{item.name}</td>
                    <td className="px-8 py-6 text-texto-suave font-medium">{item.category}</td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        item.level === 'Alto' ? 'bg-rosa-blush text-red-700' :
                        item.level === 'Médio' ? 'bg-amarelo-mel text-yellow-800' :
                        'bg-verde-menta text-verde-800'
                      }`}>
                        {item.level}
                      </span>
                    </td>
                    <td className="px-8 py-6 italic text-texto-suave">{item.alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
