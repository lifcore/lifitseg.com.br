import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PRECOS_REFERENCIA, TABELA_EM, precoDaFicha, reais } from '../content/precosReferencia.ts'

test('preço de referência: sem plano só de internação, valores positivos e uma linha por operadora', () => {
  assert.ok(PRECOS_REFERENCIA.length >= 6)
  for (const p of PRECOS_REFERENCIA) {
    assert.ok(!/hospitalar/i.test(p.produto), `${p.produto} é hospitalar`)
    assert.ok(p.porPessoa > 50 && p.porPessoa < 3000, `${p.operadora}: ${p.porPessoa}`)
  }
  assert.equal(new Set(PRECOS_REFERENCIA.map((p) => p.slugFicha)).size, PRECOS_REFERENCIA.length)
  assert.match(TABELA_EM, /^\d{2}\/\d{2}\/\d{4}$/)
})

test('preço de referência: busca pela ficha e formato em reais', () => {
  assert.equal(precoDaFicha('amil')?.operadora, 'Amil')
  assert.equal(precoDaFicha('nao-existe'), null)
  assert.match(reais(129.1), /129,10/)
})
