// Endereços das páginas de conteúdo para o sitemap (15/12/2026).
// O sitemap antigo listava só 22 endereços; as fichas de operadora e as
// Referências em Saúde ficavam de fora. Combinação de especialidade e região
// sem nenhuma instituição não entra (página vazia não deve ser indexada).

export type EntradaMapa = {
  caminho: string
  prioridade: number
  frequencia: 'weekly' | 'monthly'
}

export function enderecosDeConteudo(dados: {
  regioes: readonly string[]
  especialidades: readonly string[]
  instituicoes: readonly string[]
  operadoras: readonly string[]
  combinacoesComDados: readonly { especialidade: string; regiao: string }[]
}): EntradaMapa[] {
  const m = (caminho: string, prioridade: number): EntradaMapa => ({ caminho, prioridade, frequencia: 'monthly' })
  const lista: EntradaMapa[] = [
    m('/referencias-saude', 0.8),
    m('/referencias-saude/especialidades', 0.6),
    ...['hospitais', 'clinicas', 'laboratorios'].map((t) => m(`/referencias-saude/${t}`, 0.6)),
  ]
  for (const r of dados.regioes) {
    lista.push(m(`/referencias-saude/regiao/${r}`, 0.7))
    for (const t of ['hospitais', 'clinicas', 'laboratorios']) lista.push(m(`/referencias-saude/${t}/${r}`, 0.6))
  }
  for (const e of dados.especialidades) lista.push(m(`/referencias-saude/${e}`, 0.6))
  for (const c of dados.combinacoesComDados) lista.push(m(`/referencias-saude/${c.especialidade}/${c.regiao}`, 0.5))
  for (const s of dados.instituicoes) lista.push(m(`/referencias-saude/instituicao/${s}`, 0.5))
  for (const s of dados.operadoras) lista.push(m(`/operadoras/${s}`, 0.7))

  // sem repetidos e sem slug vazio
  const vistos = new Set<string>()
  return lista.filter((x) => {
    if (/\/$|\/\//.test(x.caminho) || vistos.has(x.caminho)) return false
    vistos.add(x.caminho)
    return true
  })
}
