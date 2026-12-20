// Comparações "X ou Y" entre as operadoras principais (lote 3 de SEO, aprovado por Raphael em 20/12/2026).
// Só dados com fonte: preço de referência do banco do Lifcore (motor de cotação) e IDSS da ANS (ficha do Lifcore).
// Os pares são fixos (estrutura); o preço de cada lado é lido do banco na hora de montar a página.
// Nenhuma afirmação de rede, cobertura ou qualidade que não venha dessas fontes.
import { OPERADORAS_REFERENCIA, type OperadoraReferencia, type PrecoReferencia } from './precosReferencia.ts'

export const SLUGS_COMPARAVEIS = ['amil', 'bradesco', 'hapvida-sp-rj', 'porto-seguro', 'sobam', 'sulamerica', 'unimed-jundiai'] as const

export type Par = { slug: string; a: OperadoraReferencia; b: OperadoraReferencia }

function curto(slugFicha: string): string {
  return slugFicha.replace('-sp-rj', '').replace('-seguro', '')
}

/** Todos os pares, em ordem alfabética do nome (a antes de b). */
export function pares(): Par[] {
  const ops = SLUGS_COMPARAVEIS.map((s) => OPERADORAS_REFERENCIA.find((p) => p.slugFicha === s)).filter(
    (p): p is (typeof OPERADORAS_REFERENCIA)[number] => !!p,
  ).map((p) => ({ slugFicha: p.slugFicha, operadora: p.operadora })).sort((x, y) => x.operadora.localeCompare(y.operadora, 'pt-BR'))
  const out: Par[] = []
  for (let i = 0; i < ops.length; i++)
    for (let j = i + 1; j < ops.length; j++)
      out.push({ slug: `${curto(ops[i].slugFicha)}-ou-${curto(ops[j].slugFicha)}`, a: ops[i], b: ops[j] })
  return out
}

export function parPorSlug(slug: string): Par | null {
  return pares().find((p) => p.slug === slug) ?? null
}

/** Comparações em que a operadora da ficha aparece (para os links internos da ficha). */
export function comparacoesDa(slugFicha: string): { slug: string; outra: string }[] {
  return pares()
    .filter((p) => p.a.slugFicha === slugFicha || p.b.slugFicha === slugFicha)
    .map((p) => ({ slug: p.slug, outra: p.a.slugFicha === slugFicha ? p.b.operadora : p.a.operadora }))
}

export function tipoEmpresa(p: PrecoReferencia | null): string {
  if (!p) return 'Consulte'
  return p.comIof ? 'Seguradora de saúde (cobra IOF de 2,38%)' : 'Operadora de plano de saúde'
}
