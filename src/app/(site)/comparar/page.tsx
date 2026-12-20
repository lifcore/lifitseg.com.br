// Índice das comparações "X ou Y" (lote 3 de SEO, 20/12/2026).
import type { Metadata } from 'next'
import Breadcrumb from '@/components/common/Breadcrumb'
import { pares } from '@/content/comparacoes'

export const metadata: Metadata = {
  title: 'Comparar planos de saúde empresariais: operadora com operadora',
  description: 'Amil, Bradesco Saúde, Hapvida, Porto Saúde, Sobam, SulAmérica e Unimed Jundiaí comparadas duas a duas: valor de referência por pessoa e nota da ANS.',
  alternates: { canonical: '/comparar' },
}

export default function ComparacoesPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Comparações' }]} />
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-black leading-tight sm:text-3xl">Comparar planos de saúde empresariais</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed opacity-80">
            As principais operadoras, duas a duas, com valor de referência por pessoa e a nota da ANS.
          </p>
        </div>
      </section>
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pares().map((p) => (
              <li key={p.slug}>
                <a href={`/comparar/${p.slug}`} className="block rounded-2xl border border-lifitseg-dark/10 p-4 font-semibold text-lifitseg-dark hover:border-primary">
                  {p.a.operadora} ou {p.b.operadora}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
