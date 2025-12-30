"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, LogOut, Users, Home, FileText } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Application {
  nome: string
  nick: string
  discord: string
  idade: string
  cargo: string
  microfone?: string
  horarios: string
  timestamp: string
  [key: string]: any
}

export default function AdminResultadosPage() {
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [adminApplications, setAdminApplications] = useState<Application[]>([])
  const [supportApplications, setSupportApplications] = useState<Application[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const authStatus = localStorage.getItem("imperiumAdminAuth")
    if (authStatus !== "true") {
      router.push("/admin")
      return
    }
    setIsAuthenticated(true)

    const data = localStorage.getItem("imperiumApplications")
    if (data) {
      const allApps = JSON.parse(data).reverse()
      setApplications(allApps)
      setAdminApplications(allApps.filter((app: Application) => app.cargo === "administracao"))
      setSupportApplications(allApps.filter((app: Application) => app.cargo === "suporte"))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("imperiumAdminAuth")
    router.push("/admin")
  }

  const formatDate = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const renderApplication = (app: Application, index: number) => (
    <Card key={index} className="border-2 border-border bg-card p-8 shadow-lg hover:shadow-xl transition-shadow">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-black text-foreground">{app.nome}</h3>
          <p className="mt-1 text-sm font-medium text-muted-foreground">Enviado em: {formatDate(app.timestamp)}</p>
        </div>
        <span
          className={`inline-block rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide ${
            app.cargo === "administracao"
              ? "bg-primary/20 text-primary border-2 border-primary/30"
              : "bg-accent/20 text-accent-foreground border-2 border-accent/30"
          }`}
        >
          {app.cargo === "administracao" ? "Administração" : "Suporte"}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Nick no Servidor</p>
          <p className="text-base font-semibold text-foreground">{app.nick}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">ID Discord</p>
          <p className="text-base font-semibold text-foreground">{app.discord}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Idade</p>
          <p className="text-base font-semibold text-foreground">{app.idade} anos</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Microfone</p>
          <p className="text-base font-semibold text-foreground">{app.microfone === "sim" ? "Sim" : "Não"}</p>
        </div>
        <div className="space-y-1 md:col-span-2">
          <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Horários Disponíveis</p>
          <p className="text-base font-semibold text-foreground">{app.horarios}</p>
        </div>
      </div>

      <div className="space-y-6 border-t-2 border-border pt-6">
        {Object.entries(app).map(([key, value]) => {
          if (
            ["nome", "nick", "discord", "idade", "cargo", "microfone", "horarios", "timestamp", "concordo"].includes(
              key,
            )
          )
            return null

          const questionLabels: { [key: string]: string } = {
            autoridade_abuso: "Diferença entre autoridade e abuso de poder",
            quebrar_regras: 'Staff pode quebrar regras "pelo bem do servidor"?',
            staff_infrator: "Como agir ao presenciar staff cometendo infração",
            jogador_sem_provas: "Jogador acusa outro sem provas - sua atitude",
            jogador_ofensivo: "Jogador te ofende durante atendimento - como procede",
            conflito_sem_provas: "Dois jogadores em conflito sem provas claras",
            rapido_ou_justo: "Agir rápido ou agir com justiça?",
            nao_punir: "Situação onde não punir é a melhor decisão",
            decisao_dificil: "Decisão mais difícil em comunidade online",
            wipe_reset: "Quando wipe/reset pode ser considerado justo",
            decisoes_mal_pensadas: "Impactos de decisões administrativas mal pensadas",
            educativa_punitiva: "Punição educativa ou punitiva?",
            regra_antiga: "O que fazer quando regra antiga prejudica servidor",
            atendimento_qualidade: "O que define atendimento de qualidade",
            tickets_repetitivos: "Como lidar com tickets repetitivos",
            maior_erro_suporte: "Maior erro que um suporte pode cometer",
            diferencial: "O que te diferencia dos outros candidatos",
            mudaria_servidor: "Se fosse dono do IMPERIUM, o que mudaria",
            nao_aprovar: "Por que não deveríamos te aprovar",
          }

          return (
            <div key={key}>
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                {questionLabels[key] || key}
              </p>
              <div className="rounded-lg bg-muted/50 border border-border p-4">
                <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground">{value}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b-2 border-primary/30 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-primary bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-foreground">Painel Administrativo</h1>
                <p className="text-sm font-medium text-muted-foreground">IMPERIUM ONLINE - Resultados</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => router.push("/")} className="border-border hover:bg-muted">
                <Home className="mr-2 h-4 w-4" />
                Home
              </Button>
              <Button variant="outline" onClick={handleLogout} className="border-border hover:bg-muted bg-transparent">
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <Tabs defaultValue="todos" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="todos" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Todos ({applications.length})
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Admin ({adminApplications.length})
            </TabsTrigger>
            <TabsTrigger value="suporte" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Suporte ({supportApplications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="space-y-6">
            {applications.length === 0 ? (
              <Card className="border-2 border-border bg-card p-16 text-center">
                <Users className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
                <p className="text-xl font-semibold text-muted-foreground">Nenhuma candidatura recebida ainda</p>
              </Card>
            ) : (
              applications.map((app, index) => renderApplication(app, index))
            )}
          </TabsContent>

          <TabsContent value="admin" className="space-y-6">
            {adminApplications.length === 0 ? (
              <Card className="border-2 border-border bg-card p-16 text-center">
                <Shield className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
                <p className="text-xl font-semibold text-muted-foreground">Nenhuma candidatura para Administração</p>
              </Card>
            ) : (
              adminApplications.map((app, index) => renderApplication(app, index))
            )}
          </TabsContent>

          <TabsContent value="suporte" className="space-y-6">
            {supportApplications.length === 0 ? (
              <Card className="border-2 border-border bg-card p-16 text-center">
                <FileText className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
                <p className="text-xl font-semibold text-muted-foreground">Nenhuma candidatura para Suporte</p>
              </Card>
            ) : (
              supportApplications.map((app, index) => renderApplication(app, index))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
