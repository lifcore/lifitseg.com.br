// Dados estruturados para o Google (15/12/2026): perguntas frequentes (FAQPage)
// e trilha de navegação (BreadcrumbList). Só usa o texto que já está na página.

export function faqPage(itens: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: itens.map((d) => ({
      '@type': 'Question',
      name: d.q,
      acceptedAnswer: { '@type': 'Answer', text: d.a },
    })),
  }
}

export function trilha(base: string, itens: { label: string; href?: string | null }[]) {
  const todos = [{ label: 'Início', href: '/' }, ...itens]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: todos.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${base}${it.href === '/' ? '' : it.href}` } : {}),
    })),
  }
}
