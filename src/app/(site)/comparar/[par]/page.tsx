// Comparação "X ou Y" (lote 3 de SEO, 20/12/2026). Dados do motor de cotação (preço de referência) e da ANS (IDSS),
// lado a lado, com o aviso de que o perfil da empresa muda a ordem. Sem ranking, sem afirmação de rede ou cobertura.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Breadcrumb from '@/components/common/Breadcrumb'
import { DuvidasHome } from '@/components/home/DuvidasHome'
import { lifcoreApi } from '@/services/lifcoreApi'
import type { FichaOperadora } from '@/config/fichaOperadora'
import { pares, parPorSlug, tipoEmpresa } from '@/content/comparacoes'
import { AVISO_PRECO, PERFIL_REFERENCIA, legendaTabelas, reais } from '@/content/precosReferencia'
import { carregarPrecos } from '@/services/precosReferencia'
import { linkWhatsApp } from '@/utils/whatsapp'

type PageProps = { params: Promise<{ par: string }> }

async function fichas(): Promise<FichaOperadora[]> {
  try {
    const r = await lifcoreApi.listarOperadoras()
    return (r?.data ?? []) as FichaOperadora[]
  } catch {
    return []
  }
}

export function generateStaticParams() {
  return pares().map((p) => ({ par: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { par } = await params
  const p = parPorSlug(par)
  if (!p) return { title: 'Comparação não encontrada' }
  return {
    title: `${p.a.operadora} ou ${p.b.operadora}: qual plano empresarial escolher?`,
    description: `${p.a.operadora} ou ${p.b.operadora} para a sua empresa: valor de referência por pessoa, nota da ANS (IDSS) e o que pesa na escolha, comparados lado a lado pela Lifitseg.`,
    alternates: { canonical: `/comparar/${par}` },
  }
}

function nota(f?: FichaOperadora): string {
  if (!f?.idss) return 'Não informado'
  return `${f.idss.nota.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (ano-base ${f.idss.ano})`
}

export default async function ComparacaoPage({ params }: PageProps) {
  const { par } = await params
  const p = parPorSlug(par)
  if (!p) notFound()
  const todas = await fichas()
  const fa = todas.find((f) => f.slug === p.a.slugFicha)
  const fb = todas.find((f) => f.slug === p.b.slugFicha)
  // Preço lido do banco do Lifcore na hora de montar (renova a cada hora); sem preço válido, "Consulte".
  const precos = await carregarPrecos()
  const pa = precos.find((x) => x.slugFicha === p.a.slugFicha) ?? null
  const pb = precos.find((x) => x.slugFicha === p.b.slugFicha) ?? null
  const comPreco = [pa, pb].filter((x): x is NonNullable<typeof x> => !!x)
  const nA = fa?.idss?.nota ?? null
  const nB = fb?.idss?.nota ?? null

  const linhas: { rotulo: string; a: React.ReactNode; b: React.ReactNode }[] = [
    { rotulo: 'Valor de referência, por pessoa', a: pa ? reais(pa.porPessoa) : 'Consulte', b: pb ? reais(pb.porPessoa) : 'Consulte' },
    { rotulo: 'Plano de referência', a: pa?.produto ?? 'Consulte', b: pb?.produto ?? 'Consulte' },
    { rotulo: 'Coparticipação', a: pa?.coparticipacao ?? '—', b: pb?.coparticipacao ?? '—' },
    { rotulo: 'Tipo de empresa', a: tipoEmpresa(pa), b: tipoEmpresa(pb) },
    { rotulo: 'Nota na ANS (IDSS, de 0 a 1)', a: nota(fa), b: nota(fb) },
    {
      rotulo: 'Rede credenciada',
      a: fa?.rede_credenciada ? <a href={fa.rede_credenciada} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Consultar no site</a> : 'Na ficha',
      b: fb?.rede_credenciada ? <a href={fb.rede_credenciada} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Consultar no site</a> : 'Na ficha',
    },
  ]

  const duvidas = [
    {
      q: `Qual é mais barato, ${p.a.operadora} ou ${p.b.operadora}?`,
      a:
        pa && pb
          ? (() => {
              const [m, o] = pa.porPessoa <= pb.porPessoa ? [pa, pb] : [pb, pa]
              return `No perfil de referência (${PERFIL_REFERENCIA.descricao}), a ${m.operadora} começa em ${reais(m.porPessoa)} por pessoa e a ${o.operadora} em ${reais(o.porPessoa)}, pelas tabelas atuais das operadoras. Com outras idades, cidade ou acomodação, a ordem pode mudar.`
            })()
          : 'Depende das idades, da cidade e da acomodação. Com a lista de idades da sua equipe, comparamos as duas pelas tabelas atuais.',
    },
    {
      q: `Qual tem a melhor nota na ANS?`,
      a:
        nA !== null && nB !== null
          ? `No IDSS, índice da ANS de 0 a 1, a ${p.a.operadora} tem ${nota(fa)} e a ${p.b.operadora} tem ${nota(fb)}. A nota mede qualidade, acesso, sustentabilidade e gestão da operadora inteira, não de um plano ou hospital.`
          : 'A nota do IDSS de uma delas não está disponível na nossa base. Conferimos na ANS antes da comparação.',
    },
    {
      q: 'O que mais pesa na escolha?',
      a: 'Os hospitais e laboratórios que a equipe usa, onde as pessoas moram e trabalham, a coparticipação e as regras de entrada para o tamanho da empresa. Comparamos tudo isso com a lista de idades e a cidade de cada pessoa.',
    },
  ]

  const zap = linkWhatsApp(`Olá! Vim pelo site da Lifitseg e quero comparar ${p.a.operadora} e ${p.b.operadora} para a minha empresa.`)

  return (
    <>
      <Breadcrumb items={[{ label: 'Comparações', href: '/comparar' }, { label: `${p.a.operadora} ou ${p.b.operadora}` }]} />
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-black leading-tight sm:text-3xl">
            {p.a.operadora} ou {p.b.operadora}: qual plano empresarial escolher?
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed opacity-80">
            As duas atendem empresas em Jundiaí. Abaixo, os dados que temos com fonte, lado a lado: valor de tabela para um perfil
            padrão e a nota da ANS. A escolha certa depende da rede que a sua equipe usa e do perfil da empresa.
          </p>
        </div>
      </section>
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm" style={{ borderCollapse: 'collapse', minWidth: 560 }}>
              <thead>
                <tr className="border-b border-lifitseg-dark/15">
                  <th scope="col" className="py-3 pr-4"><span className="sr-only">Critério</span></th>
                  <th scope="col" className="py-3 pr-4 font-bold text-lifitseg-dark">
                    <a href={`/operadoras/${p.a.slugFicha}`} className="underline underline-offset-2">{p.a.operadora}</a>
                  </th>
                  <th scope="col" className="py-3 font-bold text-lifitseg-dark">
                    <a href={`/operadoras/${p.b.slugFicha}`} className="underline underline-offset-2">{p.b.operadora}</a>
                  </th>
                </tr>
              </thead>
              <tbody>
                {linhas.map((l) => (
                  <tr key={l.rotulo} className="border-b border-lifitseg-dark/10">
                    <th scope="row" className="py-3 pr-4 font-semibold text-lifitseg-dark/70">{l.rotulo}</th>
                    <td className="py-3 pr-4 text-lifitseg-dark">{l.a}</td>
                    <td className="py-3 text-lifitseg-dark">{l.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-lifitseg-dark/55">
            Valor a partir de, por pessoa, por mês: {PERFIL_REFERENCIA.descricao}.{comPreco.length ? ` ${legendaTabelas(comPreco)}.` : ''} {AVISO_PRECO} IDSS: Índice de
            Desempenho da Saúde Suplementar, publicado pela ANS. A Lifitseg é corretora autorizada a comercializar as duas; a comparação
            não é ranking nem endosso.
          </p>

          <h2 className="mt-12 text-xl font-bold text-lifitseg-dark">Perguntas frequentes</h2>
          <div className="mt-4"><DuvidasHome itens={duvidas} /></div>

          <div className="mt-12 rounded-3xl bg-lifitseg-dark p-7">
            <h2 className="text-xl font-bold text-lifitseg-offwhite">Compare as duas para a sua empresa</h2>
            <p className="mt-2 text-sm leading-relaxed text-lifitseg-offwhite/70">
              Com as idades e a cidade de cada pessoa, montamos a comparação com valor, rede e regras de entrada.
            </p>
            <a href={zap} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-bold text-lifitseg-dark">
              Quero comparar {p.a.operadora} e {p.b.operadora}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
