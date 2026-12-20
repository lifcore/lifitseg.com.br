import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
import { GUIAS, DATA_REVISAO_GUIAS } from '@/content/guias'
import { REGIOES_SAUDE } from '@/config/referenciasSaude'
import { ESPECIALIDADES_SAUDE } from '@/config/referenciasSaudeEspecialidades'
import { lifcoreApi } from '@/services/lifcoreApi'
import { enderecosDeConteudo } from '@/utils/mapaDoSite'
import { pares } from '@/content/comparacoes'

async function slugs(promessa: Promise<any>): Promise<string[]> {
  try {
    const r = await promessa
    return ((r?.data ?? []) as any[]).map((x) => x?.slug).filter(Boolean)
  } catch {
    return []
  }
}

// Fichas de operadora e Referências em Saúde (15/12/2026): antes ficavam fora do sitemap.
async function conteudo(): Promise<MetadataRoute.Sitemap> {
  const [instituicoes, operadoras] = await Promise.all([
    slugs(lifcoreApi.listarReferenciasSaude()),
    slugs(lifcoreApi.listarOperadoras()),
  ])
  const pares = ESPECIALIDADES_SAUDE.flatMap((e) => REGIOES_SAUDE.map((r) => ({ e, r })))
  const combinacoesComDados = (
    await Promise.all(
      pares.map(async ({ e, r }) => {
        const n = (await slugs(lifcoreApi.listarReferenciasSaude({ especialidade: e.busca, regiao: r.slug }))).length
        return n > 0 ? { especialidade: e.slug as string, regiao: r.slug as string } : null
      }),
    )
  ).filter((x): x is { especialidade: string; regiao: string } => x !== null)

  return enderecosDeConteudo({
    regioes: REGIOES_SAUDE.map((r) => r.slug),
    especialidades: ESPECIALIDADES_SAUDE.map((e) => e.slug),
    instituicoes,
    operadoras,
    combinacoesComDados,
  }).map((x) => ({
    url: `${siteConfig.url}${x.caminho}`,
    changeFrequency: x.frequencia,
    priority: x.prioridade,
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: `${siteConfig.url}/links`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/beneficios-corporativos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...['mei', 'pme', 'rh'].map((s) => ({
      url: `${siteConfig.url}/empresas/${s}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${siteConfig.url}/plano-de-saude-empresarial-jundiai`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/comparar`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...pares().map((p) => ({
      url: `${siteConfig.url}/comparar/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${siteConfig.url}/seguros-corporativos`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/seguros-pessoais`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/sobre-e-conhecimento`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/privacidade`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    // Guias de conhecimento (M-27)
    {
      url: `${siteConfig.url}/conhecimento`,
      lastModified: new Date(DATA_REVISAO_GUIAS),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...GUIAS.map((g) => ({
      url: `${siteConfig.url}/conhecimento/${g.slug}`,
      lastModified: new Date(DATA_REVISAO_GUIAS),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...(await conteudo()),
  ]
}
