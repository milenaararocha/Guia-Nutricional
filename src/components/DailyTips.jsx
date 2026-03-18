import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, MessageCircle, Bookmark, MoreHorizontal } from 'lucide-react'

const POSTS = [
  {
    id: 1,
    author: "Nutri GutGuide",
    avatar: "🌿",
    image: "/nutritional_tip_post.png", // We will move the generated image to public
    likes: "1.2k",
    caption: "A base de uma boa digestão começa na escolha consciente. Alimentos fermentados e fibras solúveis são seus melhores amigos. 🥑✨ #GutHealth #LowFODMAP #VidaSaudavel",
    time: "2 horas atrás"
  }
]

export default function DailyTips() {
  return (
    <section className="py-24 px-6 bg-branco-leite">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-lora mb-4">Dicas Diárias</h2>
          <p className="text-texto-suave text-lg font-medium max-w-2xl mx-auto">
            Inspiração e conhecimento para o seu dia a dia, direto no seu feed.
          </p>
        </div>

        <div className="w-full max-w-lg">
          {POSTS.map((post) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2.5rem] border border-borda-suave shadow-xl overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 flex justify-between items-center transition-all bg-creme-areia/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-verde-sage flex items-center justify-center text-white text-xl">
                    {post.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-texto-principal text-sm">{post.author}</p>
                    <p className="text-[10px] text-texto-suave font-bold uppercase tracking-wider">{post.time}</p>
                  </div>
                </div>
                <button className="text-texto-suave hover:text-texto-principal">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* Image */}
              <div className="aspect-square bg-creme-areia relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt="Nutritional Tip" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>

              {/* Actions */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-4">
                    <button className="text-red-500 hover:scale-110 transition-transform">
                      <Heart size={26} fill="currentColor" />
                    </button>
                    <button className="text-texto-principal hover:scale-110 transition-transform">
                      <MessageCircle size={26} />
                    </button>
                    <button className="text-texto-principal hover:scale-110 transition-transform">
                      <Share2 size={26} />
                    </button>
                  </div>
                  <button className="text-texto-principal hover:scale-110 transition-transform">
                    <Bookmark size={26} />
                  </button>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <p className="text-sm font-bold text-texto-principal">{post.likes} curtidas</p>
                  <p className="text-sm leading-relaxed text-texto-suave">
                    <span className="font-bold text-texto-principal mr-2">{post.author}</span>
                    {post.caption}
                  </p>
                </div>
                
                <div className="mt-6 pt-6 border-t border-borda-suave">
                  <p className="text-xs font-bold text-verde-sage cursor-pointer hover:underline uppercase tracking-widest">Ver todos os 48 comentários</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
