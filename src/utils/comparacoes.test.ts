import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pares, parPorSlug, comparacoesDa } from '../content/comparacoes.ts'

test('comparações: 21 pares únicos das 7 principais, em ordem alfabética', () => {
  const ps = pares()
  assert.equal(ps.length, 21)
  assert.equal(new Set(ps.map((p) => p.slug)).size, 21)
  for (const p of ps) {
    assert.match(p.slug, /^[a-z-]+-ou-[a-z-]+$/)
    assert.ok(p.a.operadora.localeCompare(p.b.operadora, 'pt-BR') < 0)
  }
  assert.equal(parPorSlug('amil-ou-bradesco')?.b.operadora, 'Bradesco Saúde')
  assert.equal(parPorSlug('nao-existe'), null)
  assert.equal(comparacoesDa('amil').length, 6)
  assert.equal(comparacoesDa('plena-saude').length, 0)
})
