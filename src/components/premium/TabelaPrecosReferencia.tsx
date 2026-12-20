import { AVISO_PRECO, PERFIL_REFERENCIA, legendaTabelas, reais } from '@/content/precosReferencia'
import { carregarPrecos } from '@/services/precosReferencia'

// Tabela de preço de referência (página de Jundiaí). Fonte: banco do Lifcore (motor de cotação sobre as tabelas do robô).
// Sem preço válido no banco, a seção não aparece.
export async function TabelaPrecosReferencia() {
  const itens = await carregarPrecos()
  if (!itens.length) return null
  return (
    <section className="sec papel" aria-labelledby="precos-referencia">
      <div className="wrap">
        <p className="eyebrow claro">Valores de referência</p>
        <h2 id="precos-referencia">Quanto custa em Jundiaí.</h2>
        <p className="pm-nota" style={{ marginBottom: '1.25rem' }}>
          A partir de, por pessoa, por mês: {PERFIL_REFERENCIA.descricao}. {legendaTabelas(itens)}.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="w-full text-left text-sm" style={{ borderCollapse: 'collapse', minWidth: 520 }}>
            <thead>
              <tr className="border-b border-lifitseg-line">
                <th scope="col" className="py-3 pr-4 font-semibold">Operadora</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Plano</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Coparticipação</th>
                <th scope="col" className="py-3 text-right font-semibold">A partir de, por pessoa</th>
              </tr>
            </thead>
            <tbody>
              {itens.map((p) => (
                <tr key={p.operadora} className="border-b border-lifitseg-line">
                  <td className="py-3 pr-4">
                    <a href={`/operadoras/${p.slugFicha}`} className="underline underline-offset-2">{p.operadora}</a>
                  </td>
                  <td className="py-3 pr-4">{p.produto}</td>
                  <td className="py-3 pr-4">{p.coparticipacao ?? '—'}</td>
                  <td className="py-3 text-right font-semibold">{reais(p.porPessoa)}{p.comIof ? '*' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pm-nota">{AVISO_PRECO} Planos só de internação (hospitalares) não entram na lista. * Já com IOF de 2,38%, cobrado nos seguros saúde.</p>
      </div>
    </section>
  )
}
