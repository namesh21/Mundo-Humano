// Registro das páginas de atendimento: usado no menu, rodapé, home e links "relacionados".
export const PAGINAS: Record<string, { nome: string; resumo: string }> = {
  'terapia-de-casal-campo-grande': {
    nome: 'Terapia de casal',
    resumo: 'Comunicação, conflitos que se repetem, crises e decisões difíceis, para casais de qualquer formação.',
  },
  'psicologo-lgbt-campo-grande': {
    nome: 'Terapia inclusiva e LGBTQIA+',
    resumo: 'Atendimento afirmativo, com seu nome, seus pronomes e sua história respeitados.',
  },
  'psicologo-online': {
    nome: 'Psicólogo online',
    resumo: 'Sessões por vídeo de segunda a sábado, com escuta psicanalítica, para qualquer cidade.',
  },
  'psicologo-ansiedade-campo-grande': {
    nome: 'Ansiedade',
    resumo: 'Preocupação constante, crises, insônia e o corpo em alerta: entender e lidar com a ansiedade.',
  },
  'psicologo-depressao-campo-grande': {
    nome: 'Depressão e desânimo',
    resumo: 'Quando a energia some e as coisas perdem a graça, a terapia ajuda a encontrar caminhos.',
  },
  'psicologo-adolescentes-campo-grande': {
    nome: 'Adolescentes',
    resumo: 'Escuta para adolescentes a partir de 14 anos e orientação para pais e responsáveis.',
  },
  'terapia-familiar-campo-grande': {
    nome: 'Terapia familiar',
    resumo: 'Para famílias que querem conviver melhor e atravessar juntas um momento difícil.',
  },
};

export const urlPagina = (slug: string) => `/${slug}/`;
