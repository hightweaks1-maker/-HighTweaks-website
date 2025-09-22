"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type ServicePackage = {
  id: string
  name: string
  price: string
  icon: string
  paymentUrl: string
}

const servicePackages: ServicePackage[] = [
  {
    id: "infinity",
    name: "PACOTE INFINITY",
    price: "R$ 189,99",
    icon: "⚡",
    paymentUrl: "https://pay.cakto.com.br/39qd8pp_578286",
  },
  {
    id: "diamond",
    name: "PACOTE DIAMOND",
    price: "R$ 148,99",
    icon: "💎",
    paymentUrl: "https://pay.cakto.com.br/32mdpwa_574033",
  },
  {
    id: "gold",
    name: "PACOTE GOLD",
    price: "R$ 54,99",
    icon: "🏆",
    paymentUrl: "https://pay.cakto.com.br/msd8xar_574042",
  },
]

const availableTimes = ["19:30", "21:30"]

interface SchedulingSystemProps {
  packageId?: string
}

export default function SchedulingSystem({ packageId }: SchedulingSystemProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [selectedPackage, setSelectedPackage] = useState<string>(packageId || "")
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    discord: "",
  })
  const [isOpen, setIsOpen] = useState(false)

  const isDateAvailable = (date: Date) => {
    const day = date.getDay()
    return day >= 1 && day <= 6 // Monday (1) to Saturday (6)
  }

  const handleSchedule = () => {
    if (!selectedDate || !selectedTime || !selectedPackage || !customerInfo.name || !customerInfo.email) {
      alert("Por favor, preencha todos os campos obrigatórios.")
      return
    }

    const selectedPackageInfo = servicePackages.find((pkg) => pkg.id === selectedPackage)
    if (!selectedPackageInfo) {
      alert("Pacote não encontrado.")
      return
    }

    // Redirect directly to payment
    window.location.href = selectedPackageInfo.paymentUrl

    // Reset form
    setIsOpen(false)
    setCustomerInfo({ name: "", email: "", phone: "", discord: "" })
    setSelectedTime("")
    setSelectedPackage(packageId || "")
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="w-full bg-[#8000FF] hover:bg-[#9933FF] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          {packageId ? "AGENDAR E PAGAR" : "Agendar Otimização"}
        </Button>
      </DialogTrigger>

      <DialogContent className="bg-[#0A0A0A] border-[#8000FF]/30 text-white max-w-6xl max-h-[95vh] overflow-y-auto rounded-xl shadow-2xl">
        <DialogHeader className="border-b border-[#8000FF]/20 pb-6">
          <DialogTitle className="text-3xl text-[#8000FF] text-center font-bold">
            Agendar Serviço de Otimização
          </DialogTitle>
          <p className="text-gray-400 text-center mt-2">
            Escolha seu pacote, data e horário para transformar sua experiência de jogo
          </p>
        </DialogHeader>

        <div className="grid lg:grid-cols-2 gap-8 p-6">
          <div className="space-y-8">
            <div>
              <Label className="text-xl font-bold text-[#8000FF] mb-6 block flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Escolha seu Pacote
              </Label>
              <div className="space-y-4">
                {servicePackages.map((pkg) => (
                  <Card
                    key={pkg.id}
                    className={`cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                      selectedPackage === pkg.id
                        ? "bg-[#8000FF]/20 border-[#8000FF] shadow-lg shadow-[#8000FF]/20"
                        : "bg-[#20002E]/20 border-[#8000FF]/30 hover:border-[#8000FF]/60 hover:bg-[#20002E]/30"
                    }`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{pkg.icon}</span>
                        <div>
                          <div className="font-bold text-white text-lg">{pkg.name}</div>
                          <div className="text-[#8000FF] font-bold text-xl">{pkg.price}</div>
                        </div>
                      </div>
                      {selectedPackage === pkg.id && (
                        <Badge className="bg-[#8000FF] text-white px-3 py-1 text-sm font-semibold">Selecionado</Badge>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xl font-bold text-[#8000FF] mb-6 block flex items-center gap-2">
                <span className="text-2xl">👤</span>
                Suas Informações
              </Label>
              <div className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-white font-medium mb-2 block">
                    Nome Completo *
                  </Label>
                  <Input
                    id="name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    className="bg-[#20002E]/20 border-[#8000FF]/30 text-white h-12 rounded-lg focus:border-[#8000FF] focus:ring-2 focus:ring-[#8000FF]/20 transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-white font-medium mb-2 block">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    className="bg-[#20002E]/20 border-[#8000FF]/30 text-white h-12 rounded-lg focus:border-[#8000FF] focus:ring-2 focus:ring-[#8000FF]/20 transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-white font-medium mb-2 block">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="bg-[#20002E]/20 border-[#8000FF]/30 text-white h-12 rounded-lg focus:border-[#8000FF] focus:ring-2 focus:ring-[#8000FF]/20 transition-all"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <Label htmlFor="discord" className="text-white font-medium mb-2 block">
                    Discord
                  </Label>
                  <Input
                    id="discord"
                    value={customerInfo.discord}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, discord: e.target.value })}
                    className="bg-[#20002E]/20 border-[#8000FF]/30 text-white h-12 rounded-lg focus:border-[#8000FF] focus:ring-2 focus:ring-[#8000FF]/20 transition-all"
                    placeholder="usuario#1234"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <Label className="text-xl font-bold text-[#8000FF] mb-6 block flex items-center gap-2">
                <span className="text-2xl">📅</span>
                Escolha a Data
              </Label>
              <Card className="bg-[#20002E]/20 border-[#8000FF]/30 rounded-xl">
                <CardContent className="p-6">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => !isDateAvailable(date) || date < new Date()}
                    className="text-white rounded-lg"
                    classNames={{
                      day_selected: "bg-[#8000FF] text-white hover:bg-[#8000FF] focus:bg-[#8000FF]",
                      day_today: "bg-[#20002E] text-[#8000FF] font-bold",
                      day: "hover:bg-[#8000FF]/20 rounded-lg transition-colors",
                    }}
                  />
                  <p className="text-sm text-gray-400 mt-4 text-center">* Disponível de Segunda a Sábado</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <Label className="text-xl font-bold text-[#8000FF] mb-6 block flex items-center gap-2">
                <span className="text-2xl">⏰</span>
                Escolha o Horário
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                    className={`h-14 text-lg font-semibold rounded-lg transition-all duration-300 ${
                      selectedTime === time
                        ? "bg-[#8000FF] hover:bg-[#9933FF] text-white shadow-lg shadow-[#8000FF]/30"
                        : "border-[#8000FF]/30 text-white hover:bg-[#8000FF]/10 hover:border-[#8000FF] bg-[#20002E]/20"
                    }`}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>

            {selectedPackage && selectedDate && selectedTime && (
              <Card className="bg-gradient-to-r from-[#8000FF]/10 to-[#20002E]/20 border-[#8000FF]/50 rounded-xl">
                <CardHeader>
                  <CardTitle className="text-[#8000FF] text-xl flex items-center gap-2">
                    <span className="text-2xl">📋</span>
                    Resumo do Agendamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-white">
                    <div className="flex justify-between">
                      <strong>Pacote:</strong>
                      <span className="text-[#8000FF] font-semibold">
                        {servicePackages.find((p) => p.id === selectedPackage)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <strong>Valor:</strong>
                      <span className="text-[#8000FF] font-bold text-lg">
                        {servicePackages.find((p) => p.id === selectedPackage)?.price}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <strong>Data:</strong>
                      <span>{selectedDate.toLocaleDateString("pt-BR")}</span>
                    </div>
                    <div className="flex justify-between">
                      <strong>Horário:</strong>
                      <span>{selectedTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="flex justify-center pt-6 border-t border-[#8000FF]/20">
          <Button
            onClick={handleSchedule}
            disabled={!selectedDate || !selectedTime || !selectedPackage || !customerInfo.name || !customerInfo.email}
            className="bg-[#8000FF] hover:bg-[#9933FF] text-white px-12 py-4 text-xl font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            Confirmar e Pagar Agendamento
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
