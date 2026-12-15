import type { Metadata } from 'next'
import { lifcoreApi } from '@/services/lifcoreApi'
import { REGIOES_SAUDE } from '@/config/referenciasSaude'
import { CategoriaHub } from '@/components/referencias-saude/CategoriaHub'

export const metadata: Metadata = {
  title: 'Laboratórios de referência',
  description: 'Laboratórios e centros de diagnóstico privados de referência em Jundiaí, Campinas e São Paulo, organizados por região.',
  alternates: { canonical: '/referencias-saude/laboratorios' },
}

export default async function LaboratoriosPage() {
  const resultado = await lifcoreApi.listarReferenciasSaude({ tipo: 'laboratorio' })
  const instituicoes = resultado?.data ?? []
  const contagemPorRegiao = Object.fromEntries(
    REGIOES_SAUDE.map((r) => [r.slug, instituicoes.filter((i: any) => i.regiao === r.slug).length])
  )

  return (
    <CategoriaHub
      categoriaSlug="laboratorios"
      titulo="Laboratórios de referência"
      descricao="Laboratórios e centros de diagnóstico privados de referência em Jundiaí, Campinas e São Paulo — organizados por região."
      contagemPorRegiao={contagemPorRegiao}
    />
  )
}
