// Dados estruturados (15/12/2026). Rodar: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { faqPage, trilha } from './dadosEstruturados.ts'

test('FAQPage leva pergunta e resposta como estão na página', () => {
  const f = faqPage([{ q: 'Pergunta?', a: 'Resposta.' }])
  assert.equal(f['@type'], 'FAQPage')
  assert.equal(f.mainEntity[0].name, 'Pergunta?')
  assert.equal(f.mainEntity[0].acceptedAnswer.text, 'Resposta.')
})

test('trilha começa no Início e o último item fica sem endereço', () => {
  const t = trilha('https://www.lifitseg.com.br', [{ label: 'Referências', href: '/referencias-saude' }, { label: 'Jundiaí' }])
  assert.equal(t.itemListElement.length, 3)
  assert.equal(t.itemListElement[0].item, 'https://www.lifitseg.com.br')
  assert.equal(t.itemListElement[1].item, 'https://www.lifitseg.com.br/referencias-saude')
  assert.equal(t.itemListElement[2].position, 3)
  assert.ok(!('item' in t.itemListElement[2]))
})
