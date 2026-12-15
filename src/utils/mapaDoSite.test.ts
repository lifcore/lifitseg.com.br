// Sitemap completo (15/12/2026). Rodar: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enderecosDeConteudo } from './mapaDoSite.ts'

const base = {
  regioes: ['jundiai-entorno', 'campinas-regiao'],
  especialidades: ['cardiologia', 'oncologia'],
  instituicoes: ['hospital-a', 'hospital-a', ''],
  operadoras: ['hapvida'],
  combinacoesComDados: [{ especialidade: 'cardiologia', regiao: 'jundiai-entorno' }],
}

test('inclui fichas de operadora, instituições e páginas por região', () => {
  const c = enderecosDeConteudo(base).map((x) => x.caminho)
  assert.ok(c.includes('/operadoras/hapvida'))
  assert.ok(c.includes('/referencias-saude/instituicao/hospital-a'))
  assert.ok(c.includes('/referencias-saude/hospitais/campinas-regiao'))
  assert.ok(c.includes('/referencias-saude/regiao/jundiai-entorno'))
})

test('combinação sem instituição fica de fora', () => {
  const c = enderecosDeConteudo(base).map((x) => x.caminho)
  assert.ok(c.includes('/referencias-saude/cardiologia/jundiai-entorno'))
  assert.ok(!c.includes('/referencias-saude/oncologia/jundiai-entorno'))
})

test('sem repetidos nem slug vazio', () => {
  const c = enderecosDeConteudo(base).map((x) => x.caminho)
  assert.equal(new Set(c).size, c.length)
  assert.ok(!c.some((x) => x.endsWith('/')))
})
