"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Home, Shield, AlertTriangle } from "lucide-react"

interface FormData {
  nome: string
  nick: string
  discord: string
  idade: string
  microfone: string
  horarios: string
  autoridade_abuso: string
  quebrar_regras: string
  staff_infrator: string
  jogador_sem_provas: string
  jogador_ofensivo: string
  conflito_sem_provas: string
  rapido_ou_justo: string
  nao_punir: string
  decisao_dificil: string
  wipe_reset: string
  decisoes_mal_pensadas: string
  educativa_punitiva: string
  regra_antiga: string
  diferencial: string
  mudaria_servidor: string
  nao_aprovar: string
  concordo: boolean
  timestamp: string
  cargo: string
}

export default function FormularioAdministracao() {
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    nick: "",
    discord: "",
    idade: "",
    microfone: "",
    horarios: "",
    autoridade_abuso: "",
    quebrar_regras: "",
    staff_infrator: "",
    jogador_sem_provas: "",
    jogador_ofensivo: "",
    conflito_sem_provas: "",
    rapido_ou_justo: "",
    nao_punir: "",
    decisao_dificil: "",
    wipe_reset: "",
    decisoes_mal_pensadas: "",
    educativa_punitiva: "",
    regra_antiga: "",
    diferencial: "",
    mudaria_servidor: "",
    nao_aprovar: "",
    concordo: false,
    timestamp: "",
    cargo: "administracao",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dataWithTimestamp = {
      ...formData,
      timestamp: new Date().toISOString(),
    }

    const existingData = localStorage.getItem("imperiumApplications")
    const applications = existingData ? JSON.parse(existingData) : []
    applications.push(dataWithTimestamp)
    localStorage.setItem("imperiumApplications", JSON.stringify(applications))

    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })

    setTimeout(() => {
      router.push("/")
    }, 3000)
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
                <h1 className="text-2xl font-black text-foreground">IMPERIUM ONLINE</h1>
                <p className="text-sm font-medium text-muted-foreground">Formulário de Administração</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => router.push("/")} className="border-border hover:bg-muted">
              <Home className="mr-2 h-4 w-4" />
              Voltar
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <Card className="mx-auto max-w-4xl border-2 border-border bg-card p-8 md:p-12 shadow-2xl">
          {submitted ? (
            <div className="text-center py-16">
              <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h2 className="mb-3 text-4xl font-black text-foreground">Formulário Enviado!</h2>
              <p className="text-lg text-muted-foreground">
                Sua candidatura foi registrada. Aguarde o contato da equipe.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">Redirecionando...</p>
            </div>
          ) : (
            <>
              <div className="mb-10 text-center">
                <h2 className="mb-3 text-4xl font-black text-foreground">Formulário Oficial de Recrutamento — Staff</h2>
                <p className="text-lg text-primary font-bold">Cargo: Administração</p>
                <div className="mt-6 h-1 w-24 mx-auto bg-primary" />
              </div>

              <div className="mb-8 rounded-lg border-2 border-primary/50 bg-primary/5 p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground text-lg mb-2">AVISO IMPORTANTE</p>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      Este formulário é rigoroso. Respostas curtas, sem lógica ou copiadas resultarão em reprovação
                      imediata. Leia com atenção e responda com seriedade, clareza e maturidade.
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-10">
                {/* DADOS DO CANDIDATO */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    DADOS DO CANDIDATO
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="nome" className="text-base font-semibold text-foreground">
                        Nome real <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="nome"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="bg-input border-2 border-border h-12 text-base"
                        placeholder="Seu nome completo"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="nick" className="text-base font-semibold text-foreground">
                        Nick no servidor <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="nick"
                        required
                        value={formData.nick}
                        onChange={(e) => setFormData({ ...formData, nick: e.target.value })}
                        className="bg-input border-2 border-border h-12 text-base"
                        placeholder="Seu nickname no IMPERIUM ONLINE"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="discord" className="text-base font-semibold text-foreground">
                        ID do Discord <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="discord"
                        required
                        value={formData.discord}
                        onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                        className="bg-input border-2 border-border h-12 text-base"
                        placeholder="exemplo#1234 ou ID numérico"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="idade" className="text-base font-semibold text-foreground">
                        Idade <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="idade"
                        required
                        type="number"
                        min="13"
                        max="99"
                        value={formData.idade}
                        onChange={(e) => setFormData({ ...formData, idade: e.target.value })}
                        className="bg-input border-2 border-border h-12 text-base"
                        placeholder="Sua idade"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-base font-semibold text-foreground">
                        Possui microfone funcional? <span className="text-primary">*</span>
                      </Label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="microfone"
                            value="sim"
                            required
                            onChange={(e) => setFormData({ ...formData, microfone: e.target.value })}
                            className="h-4 w-4 text-primary"
                          />
                          <span className="text-base text-foreground">Sim</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="microfone"
                            value="nao"
                            required
                            onChange={(e) => setFormData({ ...formData, microfone: e.target.value })}
                            className="h-4 w-4 text-primary"
                          />
                          <span className="text-base text-foreground">Não</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="horarios" className="text-base font-semibold text-foreground">
                        Horários disponíveis (dias e horários) <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="horarios"
                        required
                        value={formData.horarios}
                        onChange={(e) => setFormData({ ...formData, horarios: e.target.value })}
                        className="bg-input border-2 border-border h-12 text-base"
                        placeholder="Ex: Segunda a Sexta - 18h às 23h"
                      />
                    </div>
                  </div>
                </div>

                {/* ÉTICA, POSTURA E RESPONSABILIDADE */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    ÉTICA, POSTURA E RESPONSABILIDADE
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="autoridade_abuso" className="text-base font-semibold text-foreground">
                        Explique com suas palavras a diferença entre autoridade e abuso de poder.{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="autoridade_abuso"
                        required
                        rows={6}
                        value={formData.autoridade_abuso}
                        onChange={(e) => setFormData({ ...formData, autoridade_abuso: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Explique de forma clara e detalhada..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="quebrar_regras" className="text-base font-semibold text-foreground">
                        Um staff pode quebrar regras "pelo bem do servidor"? Justifique sua resposta.{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="quebrar_regras"
                        required
                        rows={6}
                        value={formData.quebrar_regras}
                        onChange={(e) => setFormData({ ...formData, quebrar_regras: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Justifique sua posição..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="staff_infrator" className="text-base font-semibold text-foreground">
                        Como você deve agir ao presenciar um membro da staff cometendo uma infração?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="staff_infrator"
                        required
                        rows={6}
                        value={formData.staff_infrator}
                        onChange={(e) => setFormData({ ...formData, staff_infrator: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Descreva sua conduta..."
                      />
                    </div>
                  </div>
                </div>

                {/* SITUAÇÕES CRÍTICAS */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    SITUAÇÕES CRÍTICAS
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="jogador_sem_provas" className="text-base font-semibold text-foreground">
                        Um jogador acusa outro de anti-RP, porém não apresenta provas. Qual é sua atitude?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="jogador_sem_provas"
                        required
                        rows={6}
                        value={formData.jogador_sem_provas}
                        onChange={(e) => setFormData({ ...formData, jogador_sem_provas: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Explique como resolveria..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="jogador_ofensivo" className="text-base font-semibold text-foreground">
                        Durante um atendimento, o jogador começa a te ofender. Como você procede?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="jogador_ofensivo"
                        required
                        rows={6}
                        value={formData.jogador_ofensivo}
                        onChange={(e) => setFormData({ ...formData, jogador_ofensivo: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Descreva sua reação..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="conflito_sem_provas" className="text-base font-semibold text-foreground">
                        Dois jogadores entram em conflito e ambos alegam estar certos, sem provas claras. O que você
                        faz? <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="conflito_sem_provas"
                        required
                        rows={6}
                        value={formData.conflito_sem_provas}
                        onChange={(e) => setFormData({ ...formData, conflito_sem_provas: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Explique sua solução..."
                      />
                    </div>
                  </div>
                </div>

                {/* LÓGICA, MATURIDADE E DECISÃO */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    LÓGICA, MATURIDADE E DECISÃO
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="rapido_ou_justo" className="text-base font-semibold text-foreground">
                        O que é mais importante para um staff: agir rápido ou agir com justiça? Explique.{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="rapido_ou_justo"
                        required
                        rows={6}
                        value={formData.rapido_ou_justo}
                        onChange={(e) => setFormData({ ...formData, rapido_ou_justo: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Justifique sua resposta..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="nao_punir" className="text-base font-semibold text-foreground">
                        Cite uma situação onde não punir pode ser a melhor decisão.{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="nao_punir"
                        required
                        rows={6}
                        value={formData.nao_punir}
                        onChange={(e) => setFormData({ ...formData, nao_punir: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Descreva o cenário..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="decisao_dificil" className="text-base font-semibold text-foreground">
                        Qual foi a decisão mais difícil que você já precisou tomar em uma comunidade online?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="decisao_dificil"
                        required
                        rows={6}
                        value={formData.decisao_dificil}
                        onChange={(e) => setFormData({ ...formData, decisao_dificil: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Conte sua experiência..."
                      />
                    </div>
                  </div>
                </div>

                {/* PERGUNTAS PARA ADMINISTRAÇÃO */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    PERGUNTAS PARA ADMINISTRAÇÃO
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="wipe_reset" className="text-base font-semibold text-foreground">
                        Em que situação um wipe ou reset geral pode ser considerado justo?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="wipe_reset"
                        required
                        rows={6}
                        value={formData.wipe_reset}
                        onChange={(e) => setFormData({ ...formData, wipe_reset: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Explique os cenários..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="decisoes_mal_pensadas" className="text-base font-semibold text-foreground">
                        Quais os impactos de decisões administrativas mal pensadas no servidor?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="decisoes_mal_pensadas"
                        required
                        rows={6}
                        value={formData.decisoes_mal_pensadas}
                        onChange={(e) => setFormData({ ...formData, decisoes_mal_pensadas: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Descreva os impactos..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="educativa_punitiva" className="text-base font-semibold text-foreground">
                        Você prefere punir de forma educativa ou punitiva? Explique.{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="educativa_punitiva"
                        required
                        rows={6}
                        value={formData.educativa_punitiva}
                        onChange={(e) => setFormData({ ...formData, educativa_punitiva: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Justifique sua preferência..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="regra_antiga" className="text-base font-semibold text-foreground">
                        O que fazer quando uma regra antiga começa a prejudicar o servidor?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="regra_antiga"
                        required
                        rows={6}
                        value={formData.regra_antiga}
                        onChange={(e) => setFormData({ ...formData, regra_antiga: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Explique sua abordagem..."
                      />
                    </div>
                  </div>
                </div>

                {/* AVALIAÇÃO FINAL */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    AVALIAÇÃO FINAL
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="diferencial" className="text-base font-semibold text-foreground">
                        O que te diferencia da maioria dos candidatos à staff? <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="diferencial"
                        required
                        rows={6}
                        value={formData.diferencial}
                        onChange={(e) => setFormData({ ...formData, diferencial: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Destaque suas qualidades únicas..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="mudaria_servidor" className="text-base font-semibold text-foreground">
                        Se você fosse o dono do IMPERIUM ONLINE, o que mudaria imediatamente?{" "}
                        <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="mudaria_servidor"
                        required
                        rows={6}
                        value={formData.mudaria_servidor}
                        onChange={(e) => setFormData({ ...formData, mudaria_servidor: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Seja sincero e construtivo..."
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="nao_aprovar" className="text-base font-semibold text-foreground">
                        Por que não deveríamos te aprovar como staff? <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="nao_aprovar"
                        required
                        rows={6}
                        value={formData.nao_aprovar}
                        onChange={(e) => setFormData({ ...formData, nao_aprovar: e.target.value })}
                        className="bg-input border-2 border-border resize-none text-base leading-relaxed"
                        placeholder="Demonstre autocrítica..."
                      />
                    </div>
                  </div>
                </div>

                {/* DECLARAÇÃO FINAL */}
                <div>
                  <h3 className="mb-6 text-2xl font-black text-foreground border-b-2 border-primary pb-3">
                    DECLARAÇÃO FINAL
                  </h3>
                  <div className="flex items-start gap-3 rounded-lg border-2 border-border bg-muted/30 p-6">
                    <Checkbox
                      id="concordo"
                      required
                      checked={formData.concordo}
                      onCheckedChange={(checked) => setFormData({ ...formData, concordo: checked === true })}
                      className="mt-1"
                    />
                    <Label htmlFor="concordo" className="text-base leading-relaxed text-foreground cursor-pointer">
                      Declaro que todas as informações acima são verdadeiras e estou ciente de que qualquer mentira pode
                      resultar em exclusão permanente da staff. <span className="text-primary">*</span>
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-accent font-bold py-7 text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] transition-all"
                >
                  Enviar Candidatura para Administração
                </Button>
              </form>
            </>
          )}
        </Card>
      </div>
    </div>
  )
}
