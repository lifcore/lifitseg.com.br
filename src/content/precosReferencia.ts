// Preço de referência no site (opção B, aprovada por Raphael em 18 e 19/12/2026).
// Desde 20/12/2026 os valores vêm do banco do Lifcore (Raphael: "Se for colocar preço tem que puxar do banco que sempre
// vai ser atualizado"): a função preco-referencia-site roda todo dia o motor de cotação (sem IA) sobre as tabelas que o
// robô mantém, e o site lê por listar-referencias-saude?precos=1, renovando a cada hora. Preço com tabela de mais de
// 45 dias não sai do banco: a operadora aparece como "consulte". Aqui fica só a estrutura fixa (perfil e operadoras).

export const PERFIL_REFERENCIA = {
  cidade: 'Jundiaí',
  vidas: 3,
  idade: 30,
  acomodacao: 'enfermaria',
  descricao: 'empresa com 3 pessoas de 30 anos, em Jundiaí, enfermaria, empresa não MEI, opção de coparticipação mais em conta',
}

/** Operadoras com preço de referência (o banco calcula as mesmas). */
export const OPERADORAS_REFERENCIA = [
  { slugFicha: 'hapvida-sp-rj', operadora: 'Hapvida' },
  { slugFicha: 'sobam', operadora: 'Sobam' },
  { slugFicha: 'plena-saude', operadora: 'Plena Saúde' },
  { slugFicha: 'amil', operadora: 'Amil' },
  { slugFicha: 'unica-saude', operadora: 'Unica Saúde' },
  { slugFicha: 'unimed-jundiai', operadora: 'Unimed Jundiaí' },
  { slugFicha: 'porto-seguro', operadora: 'Porto Saúde' },
  { slugFicha: 'sulamerica', operadora: 'SulAmérica' },
  { slugFicha: 'bradesco', operadora: 'Bradesco Saúde' },
] as const

export type OperadoraReferencia = { slugFicha: string; operadora: string }

export type PrecoReferencia = {
  operadora: string
  slugFicha: string
  produto: string
  coparticipacao: string | null
  porPessoa: number
  comIof: boolean
  tabelaEm: string // AAAA-MM-DD
}

export const AVISO_PRECO =
  'Valor de tabela para o perfil indicado. A proposta depende das idades, da cidade, do produto e da aceitação da operadora.'

export function reais(v: number): string {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/** AAAA-MM-DD → DD/MM/AAAA. */
export function dataBR(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso
}

/** Lê a resposta da função pública; descarta linha incompleta ou com operadora fora da lista. */
export function normalizarPrecos(dados: unknown): PrecoReferencia[] {
  if (!Array.isArray(dados)) return []
  const nomes = new Map<string, string>(OPERADORAS_REFERENCIA.map((o) => [o.slugFicha, o.operadora]))
  const out: PrecoReferencia[] = []
  for (const d of dados as Record<string, unknown>[]) {
    const slug = String(d?.slugFicha ?? '')
    const valor = Number(d?.porPessoa)
    const tabela = String(d?.tabelaEm ?? '')
    if (!nomes.has(slug) || !(valor > 0) || !/^\d{4}-\d{2}-\d{2}/.test(tabela) || !d?.produto) continue
    out.push({
      operadora: nomes.get(slug)!,
      slugFicha: slug,
      produto: String(d.produto),
      coparticipacao: d.coparticipacao ? String(d.coparticipacao) : null,
      porPessoa: Math.round(valor * 100) / 100,
      comIof: d.comIof === true,
      tabelaEm: tabela.slice(0, 10),
    })
  }
  return out.sort((a, b) => a.porPessoa - b.porPessoa)
}

/** "Tabela de 08/12/2026" ou "Tabelas de 01/12/2026 a 08/12/2026". */
export function legendaTabelas(precos: PrecoReferencia[]): string {
  const datas = [...new Set(precos.map((p) => p.tabelaEm))].sort()
  if (!datas.length) return ''
  return datas.length === 1 ? `Tabela de ${dataBR(datas[0])}` : `Tabelas de ${dataBR(datas[0])} a ${dataBR(datas[datas.length - 1])}`
}
