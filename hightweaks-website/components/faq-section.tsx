"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqData = [
  {
    question: "Quanto tempo leva o processo de otimização?",
    answer: "O tempo médio é de 1h30 a 2h, podendo variar conforme as especificações do seu PC.",
  },
  {
    question: "Vocês oferecem garantia?",
    answer: "Sim, oferecemos garantia de 7 dias para todos os serviços.",
  },
  {
    question: "Preciso formatar meu PC antes do serviço?",
    answer: "A formatação varia por pacote. No Diamond, o cliente faz a formatação. Nos outros, nós realizamos.",
  },
  {
    question: "Para quais jogos a otimização é aplicada?",
    answer:
      "Nossas otimizações beneficiam todos os jogos, com destaque para: VALORANT, Rainbow Six Siege, Fortnite, Rocket League, GTA V, Counter-Strike 2, Call of Duty e Apex Legends.",
  },
  {
    question: "Como é realizado o pagamento?",
    answer: "Trabalhamos com a plataforma de pagamentos Cakto, oferecendo transações seguras.",
  },
  {
    question: "Posso remarcar meu horário?",
    answer: "Sim, permitimos reagendamentos com até 48 horas de antecedência.",
  },
]

export default function FAQSection() {
  return (
    <section className="py-20 px-4 bg-[#20002E]/10">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Perguntas <span className="text-[#8000FF]">Frequentes</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">Tire suas dúvidas sobre nossos serviços de otimização</p>

        <Accordion type="single" collapsible className="space-y-4">
          {faqData.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-[#20002E]/20 border-[#8000FF]/30 rounded-lg px-6 data-[state=open]:border-[#8000FF]"
            >
              <AccordionTrigger className="text-left text-white hover:text-[#8000FF] transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
