import { lifcoreApi } from '@/services/lifcoreApi'
import { normalizarPrecos, type PrecoReferencia } from '@/content/precosReferencia'

/** Preços de referência do banco do Lifcore (renova a cada hora). Sem resposta: lista vazia e o site mostra "consulte". */
export async function carregarPrecos(): Promise<PrecoReferencia[]> {
  try {
    const r = await lifcoreApi.listarPrecosReferencia()
    return normalizarPrecos(r?.data)
  } catch {
    return []
  }
}

export async function precoDaFicha(slug: string): Promise<PrecoReferencia | null> {
  return (await carregarPrecos()).find((p) => p.slugFicha === slug) ?? null
}
