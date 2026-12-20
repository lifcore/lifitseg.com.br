import { test } from 'node:test'
import assert from 'node:assert/strict'
import { OPERADORAS_REFERENCIA, dataBR, legendaTabelas, normalizarPrecos, reais } from '../content/precosReferencia.ts'

const linha = (o: Record<string, unknown>) => ({ slugFicha: 'amil', produto: 'Amil Bronze SP', coparticipacao: 'Completa', porPessoa: 177.19, comIof: false, tabelaEm: '2026-12-08', ...o })

test('preço do banco: aceita linha válida, ordena e usa o nome do site', () => {
  const r = normalizarPrecos([linha({ slugFicha: 'bradesco', porPessoa: '403.24', comIof: true }), linha({})])
  assert.deepEqual(r.map((p) => p.operadora), ['Amil', 'Bradesco Saúde'])
  assert.equal(r[1].porPessoa, 403.24)
  assert.equal(r[1].comIof, true)
})

test('preço do banco: descarta operadora fora da lista, valor zerado, sem data ou sem produto', () => {
  assert.equal(normalizarPrecos([linha({ slugFicha: 'outra' }), linha({ porPessoa: 0 }), linha({ tabelaEm: null }), linha({ produto: '' })]).length, 0)
  assert.deepEqual(normalizarPrecos(null), [])
  assert.deepEqual(normalizarPrecos({ erro: 1 }), [])
})

test('preço do banco: legenda das tabelas, data e reais', () => {
  const r = normalizarPrecos([linha({}), linha({ slugFicha: 'sobam', tabelaEm: '2026-12-01' })])
  assert.equal(legendaTabelas(r), 'Tabelas de 01/12/2026 a 08/12/2026')
  assert.equal(legendaTabelas(r.slice(0, 1)), `Tabela de ${dataBR(r[0].tabelaEm)}`)
  assert.equal(legendaTabelas([]), '')
  assert.match(reais(129.1), /129,10/)
  assert.equal(new Set(OPERADORAS_REFERENCIA.map((o) => o.slugFicha)).size, OPERADORAS_REFERENCIA.length)
})
