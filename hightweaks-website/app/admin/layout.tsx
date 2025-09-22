import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Dashboard - Hightweaks",
  description: "Painel administrativo para gerenciamento de agendamentos",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
