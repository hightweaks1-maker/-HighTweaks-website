"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type PortfolioItem = {
  id: string
  title: string
  category: "Pro Players" | "Streamers" | "Clientes"
  beforeFps: number
  afterFps: number
  game: string
  description: string
  image: string
  specs: string
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Pro Player VALORANT",
    category: "Pro Players",
    beforeFps: 180,
    afterFps: 320,
    game: "VALORANT",
    description:
      "Otimização completa para jogador profissional de VALORANT. Aumento significativo de FPS e redução de input lag.",
    image: "/gaming-setup-valorant-professional.jpg",
    specs: "RTX 3070, Ryzen 7 5800X, 32GB RAM",
  },
  {
    id: "2",
    title: "Streamer CS2",
    category: "Streamers",
    beforeFps: 150,
    afterFps: 280,
    game: "Counter-Strike 2",
    description: "Setup otimizado para streaming simultâneo. Performance estável durante transmissões ao vivo.",
    image: "/gaming-streaming-setup-counter-strike.jpg",
    specs: "RTX 4060 Ti, Intel i7-12700K, 16GB RAM",
  },
  {
    id: "3",
    title: "Cliente Fortnite",
    category: "Clientes",
    beforeFps: 90,
    afterFps: 165,
    game: "Fortnite",
    description: "Otimização focada em competitivo. Melhoria drástica na fluidez e responsividade.",
    image: "/gaming-setup-fortnite-competitive.jpg",
    specs: "GTX 1660 Super, Ryzen 5 3600, 16GB RAM",
  },
  {
    id: "4",
    title: "Pro Player Apex Legends",
    category: "Pro Players",
    beforeFps: 140,
    afterFps: 240,
    game: "Apex Legends",
    description: "Configuração para torneios profissionais. Zero stuttering e máxima estabilidade.",
    image: "/gaming-setup-apex-legends-professional-esports.jpg",
    specs: "RTX 3080, Ryzen 9 5900X, 32GB RAM",
  },
  {
    id: "5",
    title: "Streamer Rocket League",
    category: "Streamers",
    beforeFps: 120,
    afterFps: 200,
    game: "Rocket League",
    description: "Setup para streaming em alta qualidade. Performance consistente durante lives longas.",
    image: "/gaming-streaming-setup-rocket-league.jpg",
    specs: "RTX 3060, Intel i5-11400F, 16GB RAM",
  },
  {
    id: "6",
    title: "Cliente Rainbow Six",
    category: "Clientes",
    beforeFps: 110,
    afterFps: 190,
    game: "Rainbow Six Siege",
    description: "Otimização para ranked competitivo. Redução significativa de input lag.",
    image: "/gaming-setup-rainbow-six-siege-tactical.jpg",
    specs: "RTX 2070, Ryzen 7 3700X, 16GB RAM",
  },
]

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos")
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)

  const categories = ["Todos", "Pro Players", "Streamers", "Clientes"]

  const filteredItems =
    selectedCategory === "Todos" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Nosso <span className="text-[#8000FF]">Portfólio</span>
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Veja os resultados reais que alcançamos com nossos clientes
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "bg-[#8000FF] hover:bg-[#8000FF]/80 text-white"
                  : "border-[#8000FF]/30 text-white hover:bg-[#8000FF]/10 hover:border-[#8000FF]"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <Card className="bg-[#20002E]/20 border-[#8000FF]/30 hover:border-[#8000FF] transition-all cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 left-4 bg-[#8000FF] text-white">{item.category}</Badge>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 mb-4">{item.game}</p>

                      <div className="flex items-center justify-between">
                        <div className="text-center">
                          <div className="text-sm text-gray-400">Antes</div>
                          <div className="text-lg font-bold text-red-400">{item.beforeFps} FPS</div>
                        </div>
                        <div className="text-[#8000FF] text-2xl">→</div>
                        <div className="text-center">
                          <div className="text-sm text-gray-400">Depois</div>
                          <div className="text-lg font-bold text-green-400">{item.afterFps} FPS</div>
                        </div>
                      </div>

                      <div className="mt-4 text-center">
                        <Badge variant="outline" className="border-[#8000FF]/50 text-[#8000FF]">
                          +{Math.round(((item.afterFps - item.beforeFps) / item.beforeFps) * 100)}% FPS
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>

              <DialogContent className="bg-[#0A0A0A] border-[#8000FF]/30 text-white max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl text-[#8000FF]">{item.title}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 text-[#8000FF]">Especificações</h4>
                      <p className="text-gray-300">{item.specs}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-[#8000FF]">Jogo</h4>
                      <p className="text-gray-300">{item.game}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-[#8000FF]">Resultados</h4>
                    <div className="flex items-center justify-center gap-8 p-4 bg-[#20002E]/20 rounded-lg">
                      <div className="text-center">
                        <div className="text-sm text-gray-400">FPS Antes</div>
                        <div className="text-2xl font-bold text-red-400">{item.beforeFps}</div>
                      </div>
                      <div className="text-[#8000FF] text-3xl">→</div>
                      <div className="text-center">
                        <div className="text-sm text-gray-400">FPS Depois</div>
                        <div className="text-2xl font-bold text-green-400">{item.afterFps}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-400">Melhoria</div>
                        <div className="text-2xl font-bold text-[#8000FF]">
                          +{Math.round(((item.afterFps - item.beforeFps) / item.beforeFps) * 100)}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-[#8000FF]">Descrição</h4>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
