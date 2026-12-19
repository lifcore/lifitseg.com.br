// Preço de referência no site (opção B, aprovada por Raphael em 18 e 19/12/2026). Valores do motor de cotação do Lifcore
// (mesmo do Multicálculo, sem IA), para um perfil único e fixo. Planos só de internação (hospitalares) ficam fora.
// Atualizar todo mês, junto com a conferência de preços: rodar o motor com o PERFIL abaixo, uma operadora por vez se
// preciso, e trocar valores, produtos e TABELA_EM. Valor por pessoa = total do perfil ÷ 3, já com IOF quando houver.

export const PERFIL_REFERENCIA = {
  cidade: 'Jundiaí',
  vidas: 3,
  idade: 30,
  acomodacao: 'enfermaria',
  descricao: 'empresa com 3 pessoas de 30 anos, em Jundiaí, enfermaria, empresa não MEI, opção de coparticipação mais em conta',
}

export const TABELA_EM = '08/12/2026'

export type PrecoReferencia = {
  operadora: string
  slugFicha: string
  produto: string
  coparticipacao: 'Parcial' | 'Completa'
  porPessoa: number
  comIof?: boolean
}

export const PRECOS_REFERENCIA: PrecoReferencia[] = [
  { operadora: 'Hapvida', slugFicha: 'hapvida-sp-rj', produto: 'Nosso Médico Jundiaí', coparticipacao: 'Completa', porPessoa: 129.1 },
  { operadora: 'Sobam', slugFicha: 'sobam', produto: 'Sobam Plus I', coparticipacao: 'Completa', porPessoa: 156.29 },
  { operadora: 'Plena Saúde', slugFicha: 'plena-saude', produto: 'Confort 300 PME', coparticipacao: 'Parcial', porPessoa: 168.29 },
  { operadora: 'Amil', slugFicha: 'amil', produto: 'Amil Bronze SP', coparticipacao: 'Completa', porPessoa: 177.19 },
  { operadora: 'Unica Saúde', slugFicha: 'unica-saude', produto: 'Max 50 Emp SP', coparticipacao: 'Parcial', porPessoa: 188.59 },
  { operadora: 'Unimed Jundiaí', slugFicha: 'unimed-jundiai', produto: 'Unimed Fácil', coparticipacao: 'Completa', porPessoa: 210.01 },
  { operadora: 'Porto Saúde', slugFicha: 'porto-seguro', produto: 'Bronze Jundiaí Pró', coparticipacao: 'Completa', porPessoa: 210.49, comIof: true },
  { operadora: 'SulAmérica', slugFicha: 'sulamerica', produto: 'Direto Nacional', coparticipacao: 'Completa', porPessoa: 373.2, comIof: true },
  { operadora: 'Bradesco Saúde', slugFicha: 'bradesco', produto: 'Efetivo', coparticipacao: 'Completa', porPessoa: 403.24, comIof: true },
]

export const AVISO_PRECO =
  'Valor de tabela para o perfil indicado. A proposta depende das idades, da cidade, do produto e da aceitação da operadora.'

export function reais(v: number): string {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function precoDaFicha(slug: string): PrecoReferencia | null {
  return PRECOS_REFERENCIA.find((p) => p.slugFicha === slug) ?? null
}
