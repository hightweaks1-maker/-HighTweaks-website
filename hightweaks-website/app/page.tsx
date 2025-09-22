"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import FAQSection from "@/components/faq-section"
import SchedulingSystem from "@/components/scheduling-system"
import TestimonialsSection from "@/components/testimonials-section"
import AnimatedBackground from "@/components/animated-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white relative">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Header */}
      <header className="border-b border-[#20002E]/20 bg-[#0A0A0A]/95 backdrop-blur-sm sticky top-0 z-50 relative">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-[#8000FF]">Hightweaks</div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-white hover:text-[#8000FF] transition-colors">
              Início
            </a>
            <a href="#servicos" className="text-white hover:text-[#8000FF] transition-colors">
              Serviços
            </a>
            <a href="#faq" className="text-white hover:text-[#8000FF] transition-colors">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <SchedulingSystem />
            {/* Admin login button */}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="py-20 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            O problema não é seu PC, é a falta de <span className="text-[#8000FF]">otimização</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto text-pretty">
            Libere o poder máximo do seu PC por um investimento mínimo. Alcance FPS extremos, latência ultrabaixa e
            performance estável para dominar todas as partidas com vantagem competitiva real.
          </p>

          {/* Statistics */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#8000FF]">1300+</div>
              <div className="text-gray-400">Clientes atendidos</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-[#20002E]"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#8000FF]">+90%</div>
              <div className="text-gray-400">Aumento de FPS em média</div>
            </div>
          </div>

          <SchedulingSystem />
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-4 bg-[#20002E]/10 relative z-10">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Nossos <span className="text-[#8000FF]">Serviços</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* INFINITY Package */}
            <Card className="bg-[#20002E]/20 border-[#8000FF]/30 hover:border-[#8000FF] transition-colors">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">⚡</div>
                <Badge className="bg-[#8000FF] text-white mb-4">PACOTE INFINITY</Badge>
                <div className="text-3xl font-bold text-[#8000FF] mb-4">R$ 189,99</div>
                <p className="text-gray-300 mb-6">
                  Otimização Windows/Bios + Formatação com foco em máxima performance e qualidade.
                </p>
                <ul className="text-left text-gray-300 space-y-2 mb-6">
                  <li>✓ Todos os serviços de otimização</li>
                  <li>✓ Formatação profissional</li>
                  <li>✓ Configuração completa</li>
                  <li>✓ Suporte pós-serviço</li>
                </ul>
                <SchedulingSystem packageId="infinity" />
              </CardContent>
            </Card>

            {/* DIAMOND Package */}
            <Card className="bg-[#20002E]/20 border-[#8000FF]/30 hover:border-[#8000FF] transition-colors">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">💎</div>
                <Badge className="bg-[#8000FF] text-white mb-4">PACOTE DIAMOND</Badge>
                <div className="text-3xl font-bold text-[#8000FF] mb-4">R$ 148,99</div>
                <p className="text-gray-300 mb-6">
                  Otimização Windows/Bios - Foco em performance máxima, porém você mesmo formata.
                </p>
                <ul className="text-left text-gray-300 space-y-2 mb-6">
                  <li>✓ Otimização completa</li>
                  <li>✓ Configuração BIOS</li>
                  <li>✓ Ajustes Windows</li>
                  <li>✓ Cliente faz formatação</li>
                </ul>
                <SchedulingSystem packageId="diamond" />
              </CardContent>
            </Card>

            {/* GOLD Package */}
            <Card className="bg-[#20002E]/20 border-[#8000FF]/30 hover:border-[#8000FF] transition-colors">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🏆</div>
                <Badge className="bg-[#8000FF] text-white mb-4">PACOTE GOLD</Badge>
                <div className="text-3xl font-bold text-[#8000FF] mb-4">R$ 54,99</div>
                <p className="text-gray-300 mb-6">
                  Formatação profissional do Windows - Recomeço do zero com sistema limpo.
                </p>
                <ul className="text-left text-gray-300 space-y-2 mb-6">
                  <li>✓ Formatação completa</li>
                  <li>✓ Sistema limpo</li>
                  <li>✓ Drivers básicos</li>
                  <li>✓ Configuração inicial</li>
                </ul>
                <SchedulingSystem packageId="gold" />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <div className="relative z-10">
        <TestimonialsSection />
      </div>

      <div className="relative z-10">
        <FAQSection />
      </div>

      {/* CTA Section */}
      <section className="py-20 px-4 relative z-10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para <span className="text-[#8000FF]">dominar</span> suas partidas?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Junte-se aos mais de 1300 gamers que já transformaram sua experiência de jogo.
          </p>
          <SchedulingSystem />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#20002E]/20 py-12 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-bold text-[#8000FF] mb-4">Hightweaks</div>
              <p className="text-gray-400">Especialistas em otimização de PCs para gamers, pro players e streamers.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Horários de Atendimento</h4>
              <p className="text-gray-400">Segunda a Sábado</p>
              <p className="text-gray-400">19h30 às 21h30</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Redes Sociais</h4>
              <div className="space-y-2">
                <a
                  href="https://twitter.com/hightweaks"
                  className="block text-gray-400 hover:text-[#8000FF] transition-colors"
                >
                  Twitter @hightweaks
                </a>
                <a
                  href="https://instagram.com/hightweaks"
                  className="block text-gray-400 hover:text-[#8000FF] transition-colors"
                >
                  Instagram @hightweaks
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#20002E]/20 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Hightweaks. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
