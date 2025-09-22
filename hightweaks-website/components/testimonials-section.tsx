import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const testimonials = [
  {
    name: "Tuyz",
    username: "@tuyzvlr",
    category: "Pro Player",
    game: "Valorant",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tuyz.jpg-dwrxFNLhlIAGLpwybUnHKAOW8linBw.jpeg",
    testimonial:
      "Depois da otimização que o Hightweaks fez no meu setup, o PC ficou incrivelmente responsivo! A diferença foi absurda: FPS muito mais alto e constante, zero stuttering, sem mais aquelas travadinhas irritantes e a sensação de input lag simplesmente desapareceu.",
  },
  {
    name: "dgzin",
    username: "@realdgzin",
    category: "Pro Player",
    game: "Valorant",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dgzin.jpg-R95C4FAVytCgfXwYuOQ9rCFqG5noMg.jpeg",
    testimonial:
      "Fiz um upgrade nas peças do meu PC e o Hightweaks fez uma otimização sinistra! A combinação ficou incrível - fps alto em todos os jogos.",
  },
  {
    name: "tteuw",
    username: "@tteuw_",
    category: "Streamer",
    game: "Valorant",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tteuw.jpg-Um7h6fEI2Nc42hKacbnnarLNbiao9h.jpeg",
    testimonial:
      "Fiquei extremamente satisfeito com o serviço do Hightweaks! Em apenas duas horas de ajustes, meu PC se transformou completamente - ficou ultra responsivo e com os FPS nas alturas. A diferença de performance foi absurda, muito além do que eu esperava.",
  },
  {
    name: "cauanzin",
    username: "@cauazinvlr",
    category: "Pro Player",
    game: "Valorant",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cauanzinvlr.jpg-WVsJvSdP5U65ZA6acMFAYC5UdSsm0U.jpeg",
    testimonial:
      "Galera, otimizei meu PC com a @HighTweaks. O cara é realmente bom! Quem estiver precisando de um up no FPS é só dar um salve nele.",
  },
  {
    name: "neskwga",
    username: "@neskwga",
    category: "Pro Player",
    game: "Rainbow Six Siege",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/neskwga.jpg-WzMKYss1pGxzT4i20Gl5nyAQdcHb0i.jpeg",
    testimonial:
      "Salve rapaziada! Quem estiver precisando otimizar o PC e ganhar um bocado de FPS, indico a @HighTweaks. O cara é muito brabo, ajudou meu PC a ter uma constância maior de FPS durante a live também.",
  },
  {
    name: "RazaHR6",
    username: "@RazaHR6",
    category: "Streamer",
    game: "Rainbow Six Siege",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/razahr6.jpg-5xZyZ4alH2Iow4mGYJTxBhUQRAePSy.jpeg",
    testimonial:
      "Testei a otimização do @HighTweaks muito braba, muito estavel e ganho de fps absurdo durante a live. Serviço TOP, rápido e confiável. Recomendo.",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 bg-[#20002E]/5">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          O que dizem nossos <span className="text-[#8000FF]">clientes</span>
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Pro players e streamers que confiam na Hightweaks para maximizar sua performance
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-[#0A0A0A] border-[#8000FF]/20 hover:border-[#8000FF]/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="relative w-16 h-16 mr-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-[#8000FF] text-sm">{testimonial.username}</p>
                    <Badge variant="outline" className="border-[#8000FF]/30 text-[#8000FF] text-xs mt-1">
                      {testimonial.category} • {testimonial.game}
                    </Badge>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">"{testimonial.testimonial}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
