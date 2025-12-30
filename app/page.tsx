"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, FileText, Headphones } from "lucide-react"

export default function HomePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      {/* Header com botão admin */}
      <div className="relative overflow-hidden border-b-2 border-primary/30">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute right-4 top-4 z-10">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/admin")}
            className="border-primary/50 bg-card/50 text-foreground backdrop-blur-sm hover:border-primary hover:bg-primary/10"
          >
            <Shield className="mr-2 h-4 w-4" />
            Acesso Admin
          </Button>
        </div>

        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-block rounded-lg border-2 border-primary/40 bg-primary/10 px-6 py-3 backdrop-blur-sm">
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Recrutamento Oficial</span>
            </div>
            <h1 className="mb-6 text-6xl font-black tracking-tighter text-foreground md:text-8xl">IMPERIUM ONLINE</h1>
            <div className="mb-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent" />
            <p className="mb-6 text-xl font-semibold text-muted-foreground md:text-2xl">
              Formulário Oficial de Recrutamento — Staff
            </p>
            <p className="mb-12 text-lg text-muted-foreground">Cargos: Administração & Suporte</p>
            <Button
              size="lg"
              className="bg-[#5865F2] text-white hover:bg-[#4752C4] font-bold px-10 py-7 text-lg shadow-lg shadow-[#5865F2]/20 transition-all hover:shadow-xl hover:shadow-[#5865F2]/30 hover:scale-105"
              onClick={() => window.open("https://discord.gg/mHa4MN97aX", "_blank")}
            >
              <svg className="mr-3 h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Entrar no Discord Oficial
            </Button>
          </div>
        </div>
      </div>

      {/* Seção de seleção de formulários */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-foreground">Escolha o Cargo Desejado</h2>
            <p className="text-lg text-muted-foreground">
              Selecione abaixo o formulário correspondente ao cargo que deseja aplicar
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Card Administração */}
            <Card className="group border-2 border-border bg-card p-8 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-3 text-3xl font-black text-foreground">Administração</h3>
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Responsável por decisões administrativas, gerenciamento de regras, punições avançadas e liderança da
                equipe staff.
              </p>
              <Button
                onClick={() => router.push("/formulario-administracao")}
                className="w-full bg-primary text-primary-foreground hover:bg-accent font-bold py-6 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] transition-all"
              >
                <FileText className="mr-2 h-5 w-5" />
                Preencher Formulário
              </Button>
            </Card>

            {/* Card Suporte */}
            <Card className="group border-2 border-border bg-card p-8 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/20">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-3 text-3xl font-black text-foreground">Suporte</h3>
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Responsável por atendimento de tickets, suporte aos jogadores, resolução de dúvidas e auxílio geral na
                comunidade.
              </p>
              <Button
                onClick={() => router.push("/formulario-suporte")}
                className="w-full bg-primary text-primary-foreground hover:bg-accent font-bold py-6 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] transition-all"
              >
                <FileText className="mr-2 h-5 w-5" />
                Preencher Formulário
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-primary/20">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-sm font-medium text-muted-foreground">
            2025 IMPERIUM ONLINE - Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  )
}
