"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Shield, LogOut, Users, AlertCircle, Home } from "lucide-react"

interface Application {
  nome: string
  nick: string
  discord: string
  idade: string
  cargo: string
  horarios: string
  motivo: string
  timestamp: string
}

const ADMIN_PASSWORD = "IMPERIUM.ADMIN"

export default function AdminPage() {
  const router = useRouter()
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [applications, setApplications] = useState<Application[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    const authStatus = localStorage.getItem("imperiumAdminAuth")
    if (authStatus === "true") {
      setAuthenticated(true)
      const data = localStorage.getItem("imperiumApplications")
      if (data) {
        setApplications(JSON.parse(data).reverse()) // Mais recentes primeiro
      }
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("imperiumAdminAuth", "true")
      setAuthenticated(true)
      setError(false)
      router.push("/admin/resultados")
    } else {
      setError(true)
      setPassword("")
      setTimeout(() => setError(false), 2500)
    }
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

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/")}
          className="absolute left-4 top-4 border-border text-foreground hover:bg-muted"
        >
          <Home className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <Card className="w-full max-w-md border-2 border-border bg-card p-10 shadow-2xl">
          <div className="mb-10 text-center">
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
              <Shield className="h-10 w-10 text-primary" />
            </div>
            <div className="mb-3 inline-block rounded-lg border-2 border-primary/40 bg-primary/10 px-5 py-2">
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Acesso Restrito</span>
            </div>
            <h1 className="text-3xl font-black text-foreground">Painel Administrativo</h1>
            <p className="mt-3 text-base font-medium text-muted-foreground">IMPERIUM ONLINE</p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg border-2 border-destructive bg-destructive/10 p-4 text-center animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="mx-auto mb-2 h-6 w-6 text-destructive" />
              <p className="font-bold text-destructive">Senha Incorreta</p>
              <p className="mt-1 text-sm text-muted-foreground">Tente novamente</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="password" className="text-base font-semibold text-foreground">
                Senha de Acesso
              </Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input border-2 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary h-12 text-base"
                placeholder="Digite a senha administrativa"
                autoComplete="off"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-accent font-bold py-6 text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              <Shield className="mr-2 h-5 w-5" />
              Acessar Painel
            </Button>
          </form>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b-2 border-primary/30 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-primary bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-foreground">Painel Administrativo</h1>
                <p className="text-sm font-medium text-muted-foreground">IMPERIUM ONLINE - Sistema de Recrutamento</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => router.push("/")}
                className="border-border text-foreground hover:bg-muted"
              >
                <Home className="mr-2 h-4 w-4" />
                Home
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  localStorage.removeItem("imperiumAdminAuth")
                  setAuthenticated(false)
                  setPassword("")
                }}
                className="border-border text-foreground hover:bg-muted"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Candidaturas Recebidas</h2>
            <span className="inline-flex h-8 items-center rounded-full bg-primary/20 px-4 text-sm font-bold text-primary">
              {applications.length}
            </span>
          </div>
        </div>

        {applications.length === 0 ? (
          <Card className="border-2 border-border bg-card p-16 text-center">
            <Users className="mx-auto mb-4 h-16 w-16 text-muted-foreground/30" />
            <p className="text-xl font-semibold text-muted-foreground">Nenhuma candidatura recebida ainda</p>
            <p className="mt-2 text-sm text-muted-foreground">As candidaturas aparecerão aqui quando forem enviadas</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {applications.map((app, index) => (
              <Card
                key={index}
                className="border-2 border-border bg-card p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-foreground">{app.nome}</h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      Enviado em: {formatDate(app.timestamp)}
                    </p>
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
                    <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
                      Horários Disponíveis
                    </p>
                    <p className="text-base font-semibold text-foreground">{app.horarios}</p>
                  </div>
                </div>

                <div className="border-t-2 border-border pt-6">
                  <p className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                    Por que deveria ser aprovado:
                  </p>
                  <div className="rounded-lg bg-muted/50 border border-border p-5">
                    <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground">{app.motivo}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
