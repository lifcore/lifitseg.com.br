import type { Metadata } from 'next'
import { PaginaSegmento } from '@/components/premium/PaginaSegmento'
import { SEGMENTOS } from '@/content/segmentos'
import { TabelaPrecosReferencia } from '@/components/premium/TabelaPrecosReferencia'

const s = SEGMENTOS.jundiai

export const metadata: Metadata = {
  title: s.meta.titulo,
  description: s.meta.descricao,
  alternates: { canonical: s.rota },
}

export default function Pagina() {
  return <PaginaSegmento s={s} extra={<TabelaPrecosReferencia />} />
}
