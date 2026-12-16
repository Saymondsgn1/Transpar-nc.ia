import type { GraficoPizzaSlice } from '../components/GraficoPizza';
import {
  getTransparenciaNivel,
  MODELOS_CATALOGO,
  type TransparenciaNivel,
} from './modelos';

export type PromptBarDatum = {
  year: string;
  value?: string;
  heightPx?: number;
};

export type CategoryBarDatum = {
  label: string;
  value: string;
  heightPx: number;
};

export type DonutChartData = {
  title: string;
  slices: GraficoPizzaSlice[];
};

export type QAItem = {
  q: string;
  a: string;
  highlight?: boolean;
};

export type CriteriaRow = {
  criterio: string;
  declarado: string;
  anos: string;
};

export type OdsItem = {
  num: string;
  tag: string;
  bg: string;
  icon?: string;
  title: string;
  desc: string;
};

export type CountryCode = 'US' | 'FR' | 'CN' | 'CA' | 'BR';

export type ModeloDetalhe = {
  id: string;
  nome: string;
  empresa: string;
  setor: string;
  dataLancamento: string;
  pais: string;
  paisCode: CountryCode;
  logo: string;
  logoAlt: string;
  descricaoLonga: string;
  kpis: [
    { legenda: string; numero: string },
    { legenda: string; numero: string },
    { legenda: string; numero: string },
  ];
  transparencia: TransparenciaNivel;
  transparenciaTexto: string;
  transparenciaCorClass: string;
  metricasDeclaradas: number;
  metricasTotal: number;
  criterios: CriteriaRow[];
  ambiental: {
    promptCharts: [
      { title: string; yLabels: string[]; bars: PromptBarDatum[] },
      { title: string; yLabels: string[]; bars: PromptBarDatum[] },
      { title: string; yLabels: string[]; bars: PromptBarDatum[] },
    ];
    donuts: [DonutChartData, DonutChartData];
  };
  acesso: {
    qa: [QAItem, QAItem, QAItem, QAItem, QAItem, QAItem];
  };
  recursos: {
    donut1: DonutChartData;
    bar1: { title: string; yLabels: string[]; bars: CategoryBarDatum[] };
    bar2: { title: string; yLabels: string[]; bars: CategoryBarDatum[] };
    donut2: DonutChartData;
  };
  dados: {
    qa: [QAItem, QAItem, QAItem, QAItem, QAItem, QAItem];
  };
  resultados: {
    bar1: { title: string; yLabels: string[]; bars: CategoryBarDatum[] };
    bar2: { title: string; yLabels: string[]; bars: CategoryBarDatum[] };
    donut1: DonutChartData;
    donut2: DonutChartData;
  };
  desenvolvimento: {
    qa: [QAItem, QAItem, QAItem, QAItem, QAItem, QAItem];
  };
  ods: {
    chips: string[];
    items: OdsItem[];
  };
};

const ODS_CATALOG: Record<string, Omit<OdsItem, 'desc'>> = {
  '3': { num: '3', tag: 'SAÚDE', bg: '#4c9f38', title: 'ODS 3 — Saúde e Bem-Estar' },
  '4': { num: '4', tag: 'EDUCAÇÃO', bg: '#c5192d', title: 'ODS 4 — Educação de Qualidade' },
  '6': {
    num: '6',
    tag: 'ÁGUA POTÁVEL',
    bg: '#26bde2',
    icon: '/assets/806b5f931c47b1e4.svg',
    title: 'ODS 6 — Água Potável e Saneamento',
  },
  '7': {
    num: '7',
    tag: 'ENERGIA LIMPA',
    bg: '#fcc30b',
    icon: '/assets/0d0cd857ea3c4ea7.svg',
    title: 'ODS 7 — Energia Limpa e Acessível',
  },
  '8': {
    num: '8',
    tag: 'TRABALHO',
    bg: '#a21942',
    title: 'ODS 8 — Trabalho Decente e Crescimento Econômico',
  },
  '9': {
    num: '9',
    tag: 'INOVAÇÃO',
    bg: '#fd6925',
    icon: '/assets/4432ba8248a68d33.svg',
    title: 'ODS 9 — Indústria, Inovação e Infraestrutura',
  },
  '10': { num: '10', tag: 'IGUALDADE', bg: '#dd1367', title: 'ODS 10 — Redução das Desigualdades' },
  '12': {
    num: '12',
    tag: 'CONSUMO',
    bg: '#bf8b2e',
    icon: '/assets/8f9e161aba18b140.svg',
    title: 'ODS 12 — Consumo e Produção',
  },
  '13': {
    num: '13',
    tag: 'AÇÃO CLIMÁTICA',
    bg: '#3f7e44',
    icon: '/assets/13af9992379fd1af.svg',
    title: 'ODS 13 — Ação Contra o Clima',
  },
  '16': {
    num: '16',
    tag: 'JUSTIÇA',
    bg: '#00689d',
    title: 'ODS 16 — Paz, Justiça e Instituições Eficazes',
  },
  '17': {
    num: '17',
    tag: 'PARCERIAS',
    bg: '#19486a',
    icon: '/assets/f0938145076664e9.svg',
    title: 'ODS 17 — Parcerias e Implementação',
  },
};

function makeOds(num: string, desc: string, overrideTitle?: string, overrideTag?: string): OdsItem {
  const base = ODS_CATALOG[num] ?? ODS_CATALOG['9'];
  return {
    ...base,
    title: overrideTitle ?? base.title,
    tag: overrideTag ?? base.tag,
    desc,
  };
}

function getTransparencyMeta(nivel: TransparenciaNivel): { texto: string; corClass: string } {
  if (nivel === 'Muito transparente') {
    return { texto: 'Muito transparente!', corClass: 'text-[#197f00]' };
  }
  if (nivel === 'Transparente') {
    return { texto: 'Transparente', corClass: 'text-[#1e6f56]' };
  }
  if (nivel === 'Transparência média') {
    return { texto: 'Transparência média', corClass: 'text-[#ab8c19]' };
  }
  return { texto: 'Pouco transparente', corClass: 'text-[#b53314]' };
}

const ALL_32_METRIC_TOPICS = [
  // 13 métricas dos gráficos (Ambiental, Recursos, Resultados)
  'Emissão de CO₂ por prompt',
  'Consumo elétrico por prompt',
  'Consumo hídrico por prompt',
  'Média dos poluentes e gastos',
  'Reposição de água doce (2025)',
  'Consumo de energia dos data centers vs. setor',
  'Crescimento de demanda elétrica e emissões',
  'Reposição de água doce vs. meta 2030',
  'Emissões com energia limpa',
  'Taxa de acerto por complexidade do tema',
  'Uso no mercado de trabalho',
  'Precisão ao responder questões',
  'Precisão geral do modelo',
  // 6 métricas de Acesso e distribuição
  'Gratuito?',
  'Funciona via navegador e aplicativo?',
  'Tem plano pago?',
  'Há possibilidade de integração?',
  'Funciona localmente sem internet?',
  'Armazena dados corporativos no Brasil?',
  // 6 métricas de Dados e propriedade intelectual
  'Usa dados públicos e licenciados no treino?',
  'Utiliza busca na web em tempo real?',
  'Conversas gratuitas treinam o modelo?',
  'Requer atribuição à ferramenta?',
  'Permite desativar histórico de treino?',
  'Uso de arquivos via integração no treinamento',
  // 6 métricas de Desenvolvimento e funcionamento
  'Processa texto, áudio, imagem e vídeo?',
  'Possui janela de contexto estendida?',
  'Coordena múltiplos agentes?',
  'Integra-se a ferramentas de produtividade?',
  'Exige revisão humana?',
  'Divulga código-fonte ou pesos do modelo?',
  // 1 métrica de ODS
  'Alinhamento aos ODS da ONU',
] as const;

function buildAll32Criteria(
  baseChartRows: CriteriaRow[],
  extraDeclaredIndices: Set<number>,
  defaultYears = '2024, 2025'
): { criterios: CriteriaRow[]; metricasDeclaradas: number; metricasTotal: number } {
  const extraRows: CriteriaRow[] = ALL_32_METRIC_TOPICS.slice(13).map((topic, idx) => {
    const declared = extraDeclaredIndices.has(idx);
    return {
      criterio: topic,
      declarado: declared ? 'Sim' : 'Não',
      anos: declared ? defaultYears : 'Não declarado',
    };
  });

  const criterios = [...baseChartRows, ...extraRows];
  const metricasDeclaradas = criterios.filter((row) => row.declarado === 'Sim').length;
  return { criterios, metricasDeclaradas, metricasTotal: criterios.length };
}

const GEMINI_CRITERIA = buildAll32Criteria(
  [
    { criterio: 'Emissão de CO₂ por prompt', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Consumo elétrico por prompt', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Consumo hídrico por prompt', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Média dos poluentes e gastos', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Reposição de água doce (2025)', declarado: 'Sim', anos: '2025' },
    { criterio: 'Consumo de energia dos data centers vs. setor', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Crescimento de demanda elétrica e emissões', declarado: 'Sim', anos: '2019–2025' },
    { criterio: 'Reposição de água doce vs. meta 2030', declarado: 'Sim', anos: '2025' },
    { criterio: 'Emissões com energia limpa', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Taxa de acerto por complexidade do tema', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Uso no mercado de trabalho', declarado: 'Sim', anos: '2025, 2026' },
    { criterio: 'Precisão ao responder questões', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Precisão geral do modelo', declarado: 'Não', anos: 'Parcial' },
  ],
  new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18])
);

const GEMINI_DETAIL: ModeloDetalhe = {
  id: 'gemini',
  nome: 'Gemini',
  empresa: 'Google',
  setor: 'Geral',
  dataLancamento: '06/12/2023',
  pais: 'Estados Unidos',
  paisCode: 'US',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Google_Gemini_logo_2025.svg',
  logoAlt: 'Logotipo do Google Gemini',
  descricaoLonga:
    'O Gemini é a família de modelos multimodais desenvolvida pelo Google DeepMind, capaz de processar texto, áudio, imagem, código e vídeo nativamente. A empresa publica relatórios ambientais anuais detalhando consumo energético por prompt, emissões de carbono e metas de reposição de água doce em seus data centers.',
  kpis: [
    { legenda: 'Usuários anuais', numero: '~12 bilhões' },
    { legenda: 'Custo de operação e manutenção', numero: 'R$ ~195 bilhões' },
    { legenda: 'Dono da IA', numero: 'Google' },
  ],
  transparencia: 'Muito transparente',
  transparenciaTexto: 'Muito transparente!',
  transparenciaCorClass: 'text-[#197f00]',
  metricasDeclaradas: GEMINI_CRITERIA.metricasDeclaradas,
  metricasTotal: GEMINI_CRITERIA.metricasTotal,
  criterios: GEMINI_CRITERIA.criterios,
  ambiental: {
    promptCharts: [
      {
        title: 'Emissão de CO2 por prompt (gramas)',
        yLabels: ['2,4g', '2,2g', '2,0g', '1,8g', '1,6g', '1,4g', '1,2g', '1,0g'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023' },
          { year: '2024', value: '1,32g', heightPx: 89 },
          { year: '2025', value: '0,03g', heightPx: 4 },
          { year: '2026' },
        ],
      },
      {
        title: 'Consumo elétrico por prompt (Watt hora)',
        yLabels: ['8Wh', '7Wh', '6Wh', '5Wh', '4Wh', '3Wh', '2Wh', '1Wh'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023' },
          { year: '2024', value: '7,92Wh', heightPx: 256 },
          { year: '2025', value: '0,24Wh', heightPx: 4 },
          { year: '2026' },
        ],
      },
      {
        title: 'Consumo hídrico por prompt (mililitros)',
        yLabels: ['13,40ml', '11,60ml', '9,80ml', '8ml', '6,20ml', '4,40ml', '3,60ml', '1,80ml'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023' },
          { year: '2024', value: '8,58ml', heightPx: 182 },
          { year: '2025', value: '0,26ml', heightPx: 2 },
          { year: '2026' },
        ],
      },
    ],
    donuts: [
      {
        title: 'Média dos poluentes e gastos de todos os anos',
        slices: [
          { label: 'Poluentes', percent: 48, color: 'var(--cta-70)', legendBgClass: 'bg-[var(--cta-70)]' },
          { label: 'Energia', percent: 45, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
          { label: 'Água', percent: 7, color: '#405fa4', legendBgClass: 'bg-[#405fa4]' },
        ],
      },
      {
        title: 'Reposição de água doce (2025)',
        slices: [
          { label: 'Água reposta (29 bi L)', percent: 78, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Não reposta', percent: 22, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
    ],
  },
  acesso: {
    qa: [
      { q: 'Gratuito?', a: 'Sim', highlight: false },
      { q: 'Funciona via navegador e aplicativo?', a: 'Sim', highlight: true },
      { q: 'Tem plano pago?', a: 'Sim', highlight: true },
      { q: 'Há possibilidade de integração?', a: 'Sim', highlight: false },
      { q: 'Funciona localmente sem internet?', a: 'Sim', highlight: true },
      { q: 'Armazena dados corporativos no Brasil?', a: 'Sim', highlight: false },
    ],
  },
  recursos: {
    donut1: {
      title: 'Consumo de energia dos data centers vs. setor',
      slices: [
        { label: 'Consumo Google', percent: 17, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Economia frente ao setor', percent: 83, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
    bar1: {
      title: 'Crescimento de demanda elétrica e emissões (%)',
      yLabels: ['280%', '245%', '210%', '175%', '140%', '105%', '70%', '35%'],
      bars: [
        { label: 'Últ. ano (energia)', value: '+37%', heightPx: 37 },
        { label: 'Emissões (2019+)', value: '+80%', heightPx: 79 },
        { label: 'Energia (2019+)', value: '+250%', heightPx: 248 },
      ],
    },
    bar2: {
      title: 'Reposição de água doce vs. meta 2030 (%)',
      yLabels: ['160%', '140%', '120%', '100%', '80%', '60%', '40%', '20%'],
      bars: [
        { label: '2025 (29 bi L)', value: '78%', heightPx: 136 },
        { label: 'Meta 2030', value: '120%', heightPx: 209 },
      ],
    },
    donut2: {
      title: 'Emissões com energia limpa',
      slices: [
        { label: 'Emissões limpas', percent: 20, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Emissões normais', percent: 80, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
  },
  dados: {
    qa: [
      { q: 'Usa dados públicos e licenciados no treino?', a: 'Sim', highlight: false },
      { q: 'Utiliza busca na web em tempo real?', a: 'Sim', highlight: true },
      { q: 'Conversas gratuitas treinam o modelo?', a: 'Sim', highlight: true },
      { q: 'Requer atribuição à ferramenta?', a: 'Não', highlight: false },
      { q: 'Permite desativar histórico de treino?', a: 'Sim', highlight: false },
      { q: 'Em caso de integração, utiliza seus arquivos para treinamento?', a: 'Não', highlight: true },
    ],
  },
  resultados: {
    bar1: {
      title: 'Taxa de acerto por complexidade do tema (%)',
      yLabels: ['120%', '105%', '90%', '75%', '60%', '45%', '30%', '15%'],
      bars: [
        { label: 'Simples / CDC', value: '85%', heightPx: 197 },
        { label: 'Prevenção (saúde)', value: '54,7%', heightPx: 127 },
        { label: 'Dir. técnicas (saúde)', value: '35,4%', heightPx: 82 },
      ],
    },
    bar2: {
      title: 'Uso no mercado de trabalho — Jul/2026 (%)',
      yLabels: ['80%', '70%', '60%', '50%', '40%', '30%', '20%', '10%'],
      bars: [
        { label: 'Uso diário', value: '68%', heightPx: 236 },
        { label: '~20% das tarefas', value: '50%', heightPx: 174 },
        { label: 'Uso massivo (>75%)', value: '3%', heightPx: 10 },
      ],
    },
    donut1: {
      title: 'Precisão ao responder questões',
      slices: [
        { label: 'Acerto', percent: 55, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Erro / imprecisão', percent: 45, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
    donut2: {
      title: 'Precisão geral do modelo',
      slices: [
        { label: 'Acerto', percent: 35, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Erro / imprecisão', percent: 65, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
  },
  desenvolvimento: {
    qa: [
      { q: 'Processa texto, áudio, imagem e vídeo?', a: 'Sim', highlight: false },
      { q: 'Possui janela de contexto estendida?', a: 'Sim', highlight: true },
      { q: 'Coordena múltiplos agentes?', a: 'Sim', highlight: true },
      { q: 'Integra-se a ferramentas de produtividade?', a: 'Sim', highlight: false },
      { q: 'Exige revisão humana?', a: 'Sim', highlight: false },
      { q: 'Divulga código-fonte ou pesos do modelo?', a: 'Não', highlight: true },
    ],
  },
  ods: {
    chips: ['ODS Ambientais', 'Infraestrutura', 'Parcerias (ONU)'],
    items: [
      makeOds('7', 'Contratação de 35 GW em energia renovável e redes elétricas inteligentes para data centers.'),
      makeOds('13', 'IA para mitigar emissões e apoiar adaptação climática (Flood Hub e rotas econômicas no Maps).'),
      makeOds('6', 'Gestão hídrica responsável e reposição de 78% da água consumida em 2025 (meta 120% até 2030).'),
      makeOds('12', 'Economia circular para reduzir resíduos em aterros, reutilizar servidores e usar materiais reciclados.'),
      makeOds('9', 'Infraestrutura digital e poder computacional para pesquisas científicas e ambientais (Earth Engine).'),
      makeOds('17', 'Colaboração do Google.org com a ONU no UN Data Commons for the SDGs para monitorar os 17 ODS.'),
    ],
  },
};

const CHATGPT_CRITERIA = buildAll32Criteria(
  [
    { criterio: 'Emissão de CO₂ por prompt', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Consumo elétrico por prompt', declarado: 'Sim', anos: '2025, 2026' },
    { criterio: 'Consumo hídrico por prompt', declarado: 'Sim', anos: '2023, 2025' },
    { criterio: 'Média dos poluentes e gastos', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Reposição de água doce (2025)', declarado: 'Não', anos: 'Não declarado' },
    { criterio: 'Consumo de energia dos data centers vs. setor', declarado: 'Sim', anos: '2025' },
    { criterio: 'Crescimento de demanda elétrica e emissões', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Reposição de água doce vs. meta 2030', declarado: 'Não', anos: 'Não declarado' },
    { criterio: 'Emissões com energia limpa', declarado: 'Não', anos: 'Não declarado' },
    { criterio: 'Taxa de acerto por complexidade do tema', declarado: 'Sim', anos: '2024, 2025' },
    { criterio: 'Uso no mercado de trabalho', declarado: 'Sim', anos: '2023, 2025' },
    { criterio: 'Precisão ao responder questões', declarado: 'Não', anos: 'Parcial (MMLU)' },
    { criterio: 'Precisão geral do modelo', declarado: 'Não', anos: 'Alucinação não declarada' },
  ],
  new Set([0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18])
);

const CHATGPT_DETAIL: ModeloDetalhe = {
  id: 'chatgpt',
  nome: 'ChatGPT',
  empresa: 'OpenAI',
  setor: 'Geral',
  dataLancamento: '30/11/2022',
  pais: 'Estados Unidos',
  paisCode: 'US',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/ChatGPT-Logo.svg',
  logoAlt: 'Logotipo do ChatGPT / OpenAI',
  descricaoLonga:
    'Desenvolvido pela OpenAI, o ChatGPT recebe cerca de 2,5 bilhões de requisições diárias (ago/2025) e emite cerca de 8,4 toneladas de CO₂ por ano (mais que o dobro de um indivíduo, de 4 t/ano). Treinado com Common Crawl (250 bi de páginas / 468 TB), livros, artigos e GitHub (~13 trilhões de fichas no GPT-4), enfrenta 51 ações de direitos autorais (como NYT v. OpenAI, com 20 milhões de logs exigidos em jan/2026). Em impactos sociais, atendeu +1 milhão de pessoas com deficiência visual via Be My AI em 150 países (90% autônomo), mas rebaixa currículos de deficientes visuais em 75% das triagens; 70% dos alunos do ensino médio brasileiro já usam IA generativa, enquanto 80% da Geração Z teme que a IA dificulte o aprendizado.',
  kpis: [
    { legenda: 'Usuários anuais', numero: '~1,8 bilhão' },
    { legenda: 'Custo de operação e manutenção', numero: 'R$ ~110 bilhões' },
    { legenda: 'Dono da IA', numero: 'OpenAI' },
  ],
  transparencia: getTransparenciaNivel(
    CHATGPT_CRITERIA.metricasDeclaradas,
    CHATGPT_CRITERIA.metricasTotal
  ),
  transparenciaTexto: getTransparencyMeta(
    getTransparenciaNivel(
      CHATGPT_CRITERIA.metricasDeclaradas,
      CHATGPT_CRITERIA.metricasTotal
    )
  ).texto,
  transparenciaCorClass: getTransparencyMeta(
    getTransparenciaNivel(
      CHATGPT_CRITERIA.metricasDeclaradas,
      CHATGPT_CRITERIA.metricasTotal
    )
  ).corClass,
  metricasDeclaradas: CHATGPT_CRITERIA.metricasDeclaradas,
  metricasTotal: CHATGPT_CRITERIA.metricasTotal,
  criterios: CHATGPT_CRITERIA.criterios,
  ambiental: {
    promptCharts: [
      {
        title: 'Emissão de CO2 por prompt (gramas)',
        yLabels: ['2,4g', '2,2g', '2,0g', '1,8g', '1,6g', '1,4g', '1,2g', '1,0g'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023' },
          { year: '2024', value: '1,85g', heightPx: 176 },
          { year: '2025', value: '2,10g', heightPx: 214 },
          { year: '2026' },
        ],
      },
      {
        title: 'Consumo elétrico por prompt (Watt hora)',
        yLabels: ['0,08Wh', '0,07Wh', '0,06Wh', '0,05Wh', '0,04Wh', '0,03Wh', '0,02Wh', '0,01Wh'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023' },
          { year: '2024' },
          { year: '2025', value: '0,05Wh', heightPx: 173 },
          { year: '2026', value: '0,07Wh', heightPx: 242 },
        ],
      },
      {
        title: 'Consumo hídrico por prompt (mililitros)',
        yLabels: ['16ml', '14ml', '12ml', '10ml', '8ml', '6ml', '4ml', '2ml'],
        bars: [
          { year: '2020' },
          { year: '2021' },
          { year: '2022' },
          { year: '2023', value: '15ml', heightPx: 245 },
          { year: '2024', value: '12,5ml', heightPx: 204 },
          { year: '2025', value: '10ml', heightPx: 163 },
          { year: '2026' },
        ],
      },
    ],
    donuts: [
      {
        title: 'Média dos poluentes e gastos de todos os anos',
        slices: [
          { label: 'Poluentes', percent: 54, color: 'var(--cta-70)', legendBgClass: 'bg-[var(--cta-70)]' },
          { label: 'Energia', percent: 29, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
          { label: 'Água', percent: 17, color: '#405fa4', legendBgClass: 'bg-[#405fa4]' },
        ],
      },
      {
        title: 'Reposição de água doce (2025)',
        slices: [
          { label: 'Água reposta', percent: 45, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Não reposta', percent: 55, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
    ],
  },
  acesso: {
    qa: [
      { q: 'Gratuito?', a: 'Sim', highlight: false },
      { q: 'Funciona via navegador e aplicativo?', a: 'Sim', highlight: true },
      { q: 'Tem plano pago?', a: 'Sim', highlight: true },
      { q: 'Há possibilidade de integração?', a: 'Sim', highlight: false },
      { q: 'Funciona localmente sem internet?', a: 'Não', highlight: true },
      { q: 'Armazena dados corporativos no Brasil?', a: 'Não', highlight: false },
    ],
  },
  recursos: {
    donut1: {
      title: 'Consumo de energia dos data centers vs. setor',
      slices: [
        { label: 'Consumo OpenAI', percent: 34, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Economia frente ao setor', percent: 66, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
    bar1: {
      title: 'Crescimento de demanda elétrica e emissões (%)',
      yLabels: ['280%', '245%', '210%', '175%', '140%', '105%', '70%', '35%'],
      bars: [
        { label: 'Últ. ano (energia)', value: '+40%', heightPx: 40 },
        { label: 'Emissões (2019+)', value: '+110%', heightPx: 109 },
        { label: 'Energia (2019+)', value: '+220%', heightPx: 218 },
      ],
    },
    bar2: {
      title: 'Reposição de água doce vs. meta 2030 (%)',
      yLabels: ['160%', '140%', '120%', '100%', '80%', '60%', '40%', '20%'],
      bars: [
        { label: '2025', value: '45%', heightPx: 78 },
        { label: 'Meta 2030', value: '100%', heightPx: 174 },
      ],
    },
    donut2: {
      title: 'Emissões com energia limpa',
      slices: [
        { label: 'Emissões limpas', percent: 32, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Emissões normais', percent: 68, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
  },
  dados: {
    qa: [
      { q: 'Usa dados públicos e licenciados no treino?', a: 'Sim', highlight: false },
      { q: 'Utiliza busca na web em tempo real?', a: 'Sim', highlight: true },
      { q: 'Conversas gratuitas treinam o modelo?', a: 'Sim', highlight: true },
      { q: 'Requer atribuição à ferramenta?', a: 'Não', highlight: false },
      { q: 'Permite desativar histórico de treino?', a: 'Sim', highlight: false },
      { q: 'Em caso de integração, utiliza seus arquivos para treinamento?', a: 'Não', highlight: true },
    ],
  },
  resultados: {
    bar1: {
      title: 'Taxa de acerto por complexidade do tema (%)',
      yLabels: ['120%', '105%', '90%', '75%', '60%', '45%', '30%', '15%'],
      bars: [
        { label: 'Simples / CDC', value: '88,7%', heightPx: 205 },
        { label: 'Prevenção (saúde)', value: '62,4%', heightPx: 145 },
        { label: 'Dir. técnicas (saúde)', value: '41,8%', heightPx: 97 },
      ],
    },
    bar2: {
      title: 'Uso no mercado de trabalho — Jul/2026 (%)',
      yLabels: ['80%', '70%', '60%', '50%', '40%', '30%', '20%', '10%'],
      bars: [
        { label: 'Uso diário', value: '28%', heightPx: 97 },
        { label: '~20% das tarefas', value: '46%', heightPx: 160 },
        { label: 'Uso massivo (>75%)', value: '8%', heightPx: 28 },
      ],
    },
    donut1: {
      title: 'Precisão ao responder questões',
      slices: [
        { label: 'Acerto', percent: 89, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Erro / imprecisão', percent: 11, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
    donut2: {
      title: 'Precisão geral do modelo',
      slices: [
        { label: 'Acerto', percent: 64, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
        { label: 'Erro / imprecisão', percent: 36, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
      ],
    },
  },
  desenvolvimento: {
    qa: [
      { q: 'Processa texto, áudio, imagem e vídeo?', a: 'Sim', highlight: false },
      { q: 'Possui janela de contexto estendida?', a: 'Sim', highlight: true },
      { q: 'Coordena múltiplos agentes?', a: 'Sim', highlight: true },
      { q: 'Integra-se a ferramentas de produtividade?', a: 'Sim', highlight: false },
      { q: 'Exige revisão humana?', a: 'Sim', highlight: false },
      { q: 'Divulga código-fonte ou pesos do modelo?', a: 'Não', highlight: true },
    ],
  },
  ods: {
    chips: ['ODS Sociais', 'ODS Tecnológicas', 'ODS Políticas'],
    items: [
      makeOds(
        '4',
        'Democratiza o acesso ao conhecimento ao atuar como tutor personalizado, criar planos de aula adaptados e auxiliar no aprendizado de idiomas.'
      ),
      makeOds(
        '7',
        'Auxilia os meios de aprendizagem dos usuários como ferramenta de planejamento de atividades, facilitador de pesquisas e revisor de textos.',
        'ODS 7 — Educação',
        'EDUCAÇÃO'
      ),
      makeOds(
        '10',
        'Ao oferecer tradução instantânea em dezenas de idiomas e assistência gratuita via web, reduz barreiras linguísticas e tecnológicas para populações vulneráveis.'
      ),
      makeOds(
        '17',
        'A OpenAI mantém iniciativas de financiamento e colaboração com organizações sem fins lucrativos para desenvolver ferramentas de IA voltadas ao impacto social global.'
      ),
      makeOds(
        '3',
        'Apoia profissionais e pesquisadores médicos na síntese de literatura científica, na triagem inicial de informações e na comunicação acessível com pacientes.'
      ),
      makeOds(
        '8',
        'Aumenta a produtividade corporativa ao automatizar tarefas repetitivas, redigir códigos e apoiar a capacitação profissional contínua.'
      ),
      makeOds(
        '9',
        'Fomenta a pesquisa científica, acelera o desenvolvimento de software e impulsiona a transformação digital em diferentes setores.'
      ),
      makeOds(
        '16',
        'Organizações governamentais e do terceiro setor utilizam a IA para resumir legislações complexas, aumentar a transparência pública e combater a desinformação.'
      ),
    ],
  },
};

type SyntheticSpec = {
  id: string;
  pais: string;
  paisCode: CountryCode;
  descricaoLonga: string;
  usuarios: string;
  custoOperacao: string;
  metricasDeclaradas: number;
  co2_2024: number;
  co2_2025: number;
  wh_2024: number;
  wh_2025: number;
  ml_2024: number;
  ml_2025: number;
  mediaPoluentes: number;
  mediaEnergia: number;
  mediaAgua: number;
  aguaRepostaPct: number;
  consumoSetorPct: number;
  crescEnergiaUltAno: number;
  crescEmissoes2019: number;
  crescEnergia2019: number;
  metaAgua2030: number;
  energiaLimpaPct: number;
  acertoSimples: number;
  acertoPrevencao: number;
  acertoTecnico: number;
  usoDiario: number;
  uso20Tarefas: number;
  usoMassivo: number;
  openWeights: boolean;
  gratuito: boolean;
  localOffline: boolean;
  dadosBrasil: boolean;
  buscaWeb: boolean;
  odsList: [string, string][];
};

const SYNTHETIC_SPECS: SyntheticSpec[] = [
  {
    id: 'claude',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Família de modelos da Anthropic construída sob a abordagem de Constitutional AI, com foco em segurança, alinhamento ético, auditorias de risco e análise de documentos longos. (Dados fictícios ilustrativos.)',
    usuarios: '~480 milhões',
    custoOperacao: 'R$ ~42 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 1.18,
    co2_2025: 0.22,
    wh_2024: 6.4,
    wh_2025: 0.42,
    ml_2024: 7.2,
    ml_2025: 0.55,
    mediaPoluentes: 44,
    mediaEnergia: 46,
    mediaAgua: 10,
    aguaRepostaPct: 68,
    consumoSetorPct: 21,
    crescEnergiaUltAno: 31,
    crescEmissoes2019: 62,
    crescEnergia2019: 190,
    metaAgua2030: 110,
    energiaLimpaPct: 64,
    acertoSimples: 88,
    acertoPrevencao: 64,
    acertoTecnico: 48,
    usoDiario: 52,
    uso20Tarefas: 44,
    usoMassivo: 6,
    openWeights: false,
    gratuito: true,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['16', 'Suporte à revisão normativa, conformidade regulatória e transparência institucional em equipes jurídicas.'],
      ['9', 'Aceleração de engenharia de software segura e auditoria automatizada de sistemas críticos.'],
      ['8', 'Automação responsável de fluxos documentais com foco em supervisão humana.'],
    ],
  },
  {
    id: 'llama',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Família de modelos de linguagem com pesos abertos publicada pela Meta AI, amplamente utilizada por universidades, laboratórios públicos e desenvolvedores para execução local e pesquisa reproduzível. (Dados fictícios ilustrativos.)',
    usuarios: '~650 milhões',
    custoOperacao: 'R$ ~58 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 0.95,
    co2_2025: 0.19,
    wh_2024: 5.1,
    wh_2025: 0.31,
    ml_2024: 5.9,
    ml_2025: 0.38,
    mediaPoluentes: 40,
    mediaEnergia: 49,
    mediaAgua: 11,
    aguaRepostaPct: 74,
    consumoSetorPct: 19,
    crescEnergiaUltAno: 28,
    crescEmissoes2019: 58,
    crescEnergia2019: 175,
    metaAgua2030: 115,
    energiaLimpaPct: 72,
    acertoSimples: 83,
    acertoPrevencao: 58,
    acertoTecnico: 41,
    usoDiario: 49,
    uso20Tarefas: 39,
    usoMassivo: 5,
    openWeights: true,
    gratuito: true,
    localOffline: true,
    dadosBrasil: true,
    buscaWeb: false,
    odsList: [
      ['4', 'Democratização da pesquisa em IA em universidades e escolas técnicas por meio de pesos abertos.'],
      ['9', 'Infraestrutura aberta que permite inovação local sem dependência de APIs proprietárias.'],
      ['17', 'Ecossistema global colaborativo com benchmarks e auditorias independentes da comunidade.'],
    ],
  },
  {
    id: 'deepseek',
    pais: 'China',
    paisCode: 'CN',
    descricaoLonga:
      'Linha de modelos de raciocínio e código de pesos abertos focada em eficiência arquitetural (Mixture-of-Experts), reduzindo significativamente o custo computacional de treinamento e inferência. (Dados fictícios ilustrativos.)',
    usuarios: '~310 milhões',
    custoOperacao: 'R$ ~14 bilhões',
    metricasDeclaradas: 8,
    co2_2024: 0.88,
    co2_2025: 0.16,
    wh_2024: 4.5,
    wh_2025: 0.25,
    ml_2024: 5.1,
    ml_2025: 0.34,
    mediaPoluentes: 46,
    mediaEnergia: 42,
    mediaAgua: 12,
    aguaRepostaPct: 42,
    consumoSetorPct: 15,
    crescEnergiaUltAno: 45,
    crescEmissoes2019: 72,
    crescEnergia2019: 210,
    metaAgua2030: 95,
    energiaLimpaPct: 48,
    acertoSimples: 86,
    acertoPrevencao: 59,
    acertoTecnico: 44,
    usoDiario: 41,
    uso20Tarefas: 33,
    usoMassivo: 4,
    openWeights: true,
    gratuito: true,
    localOffline: true,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['9', 'Redução do custo de inferência e democratização de modelos avançados de raciocínio.'],
      ['7', 'Arquiteturas esparsas projetadas para menor gasto energético por consulta.'],
      ['4', 'Acesso gratuito a ferramentas de matemática, lógica e programação para estudantes.'],
    ],
  },
  {
    id: 'mistral',
    pais: 'França',
    paisCode: 'FR',
    descricaoLonga:
      'Conjunto de modelos europeus desenvolvidos pela Mistral AI em Paris, com versões abertas e corporativas otimizadas para conformidade com o AI Act da União Europeia e soberania de dados. (Dados fictícios ilustrativos.)',
    usuarios: '~190 milhões',
    custoOperacao: 'R$ ~18 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 0.82,
    co2_2025: 0.14,
    wh_2024: 4.2,
    wh_2025: 0.22,
    ml_2024: 4.8,
    ml_2025: 0.29,
    mediaPoluentes: 36,
    mediaEnergia: 52,
    mediaAgua: 12,
    aguaRepostaPct: 82,
    consumoSetorPct: 14,
    crescEnergiaUltAno: 22,
    crescEmissoes2019: 42,
    crescEnergia2019: 145,
    metaAgua2030: 120,
    energiaLimpaPct: 81,
    acertoSimples: 82,
    acertoPrevencao: 56,
    acertoTecnico: 39,
    usoDiario: 38,
    uso20Tarefas: 31,
    usoMassivo: 3,
    openWeights: true,
    gratuito: true,
    localOffline: true,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['16', 'Alinhamento antecipado às diretrizes de transparência e governança do AI Act europeu.'],
      ['7', 'Operação prioritária em matriz elétrica europeia com alta parcela de baixo carbono.'],
      ['9', 'Modelos compactos de alta eficiência para implantação soberana em empresas e governos.'],
    ],
  },
  {
    id: 'perplexity',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Motor de busca conversacional que combina modelos de linguagem com recuperação de informações em tempo real e citação explícita de fontes da web. (Dados fictícios ilustrativos.)',
    usuarios: '~240 milhões',
    custoOperacao: 'R$ ~16 bilhões',
    metricasDeclaradas: 7,
    co2_2024: 1.05,
    co2_2025: 0.28,
    wh_2024: 5.8,
    wh_2025: 0.45,
    ml_2024: 6.4,
    ml_2025: 0.52,
    mediaPoluentes: 47,
    mediaEnergia: 43,
    mediaAgua: 10,
    aguaRepostaPct: 52,
    consumoSetorPct: 24,
    crescEnergiaUltAno: 39,
    crescEmissoes2019: 68,
    crescEnergia2019: 185,
    metaAgua2030: 100,
    energiaLimpaPct: 55,
    acertoSimples: 87,
    acertoPrevencao: 63,
    acertoTecnico: 46,
    usoDiario: 44,
    uso20Tarefas: 36,
    usoMassivo: 4,
    openWeights: false,
    gratuito: true,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['4', 'Facilita a verificação de fontes em pesquisas escolares e universitárias com citações clicáveis.'],
      ['16', 'Incentiva rastreabilidade de informações e combate a respostas sem referência.'],
      ['9', 'Conecta busca semântica e síntese de literatura técnica em tempo real.'],
    ],
  },
  {
    id: 'grok',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Modelo conversacional desenvolvido pela xAI com integração a dados em tempo real da plataforma X. Apresenta baixa transparência pública quanto a pegada hídrica e datasets. (Dados fictícios ilustrativos.)',
    usuarios: '~160 milhões',
    custoOperacao: 'R$ ~49 bilhões',
    metricasDeclaradas: 4,
    co2_2024: 1.95,
    co2_2025: 1.42,
    wh_2024: 7.4,
    wh_2025: 4.8,
    ml_2024: 11.2,
    ml_2025: 8.6,
    mediaPoluentes: 58,
    mediaEnergia: 28,
    mediaAgua: 14,
    aguaRepostaPct: 18,
    consumoSetorPct: 44,
    crescEnergiaUltAno: 64,
    crescEmissoes2019: 135,
    crescEnergia2019: 268,
    metaAgua2030: 60,
    energiaLimpaPct: 26,
    acertoSimples: 78,
    acertoPrevencao: 47,
    acertoTecnico: 31,
    usoDiario: 22,
    uso20Tarefas: 19,
    usoMassivo: 2,
    openWeights: false,
    gratuito: true,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['9', 'Investimento em supercomputação e infraestrutura de alta densidade para treinamento acelerado.'],
    ],
  },
  {
    id: 'copilot',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Assistente corporativo da Microsoft integrado ao ecossistema Microsoft 365, Azure e GitHub, amplamente adotado para análise financeira, planilhas e engenharia de software. (Dados fictícios ilustrativos.)',
    usuarios: '~890 milhões',
    custoOperacao: 'R$ ~140 bilhões',
    metricasDeclaradas: 8,
    co2_2024: 1.38,
    co2_2025: 0.44,
    wh_2024: 6.9,
    wh_2025: 0.72,
    ml_2024: 8.9,
    ml_2025: 1.15,
    mediaPoluentes: 49,
    mediaEnergia: 40,
    mediaAgua: 11,
    aguaRepostaPct: 65,
    consumoSetorPct: 23,
    crescEnergiaUltAno: 41,
    crescEmissoes2019: 88,
    crescEnergia2019: 235,
    metaAgua2030: 115,
    energiaLimpaPct: 68,
    acertoSimples: 85,
    acertoPrevencao: 60,
    acertoTecnico: 43,
    usoDiario: 63,
    uso20Tarefas: 48,
    usoMassivo: 7,
    openWeights: false,
    gratuito: true,
    localOffline: false,
    dadosBrasil: true,
    buscaWeb: true,
    odsList: [
      ['8', 'Aumento de produtividade em rotinas administrativas, financeiras e de desenvolvimento.'],
      ['7', 'Compromisso corporativo da Microsoft com energia livre de carbono e reposição hídrica até 2030.'],
      ['9', 'Integração nativa em fluxos empresariais e infraestrutura de nuvem corporativa.'],
    ],
  },
  {
    id: 'midjourney',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Plataforma proprietária de geração de imagens por inteligência artificial muito utilizada em design e artes visuais, sem divulgação oficial de datasets ou relatórios ambientais. (Dados fictícios ilustrativos.)',
    usuarios: '~110 milhões',
    custoOperacao: 'R$ ~9 bilhões',
    metricasDeclaradas: 3,
    co2_2024: 2.1,
    co2_2025: 1.65,
    wh_2024: 7.6,
    wh_2025: 5.4,
    ml_2024: 10.8,
    ml_2025: 7.9,
    mediaPoluentes: 56,
    mediaEnergia: 30,
    mediaAgua: 14,
    aguaRepostaPct: 22,
    consumoSetorPct: 41,
    crescEnergiaUltAno: 52,
    crescEmissoes2019: 112,
    crescEnergia2019: 240,
    metaAgua2030: 70,
    energiaLimpaPct: 30,
    acertoSimples: 76,
    acertoPrevencao: 44,
    acertoTecnico: 29,
    usoDiario: 31,
    uso20Tarefas: 24,
    usoMassivo: 5,
    openWeights: false,
    gratuito: false,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: false,
    odsList: [
      ['9', 'Ferramenta criativa para prototipação rápida de conceitos visuais e direção de arte.'],
    ],
  },
  {
    id: 'qwen',
    pais: 'China',
    paisCode: 'CN',
    descricaoLonga:
      'Família multilíngue de modelos da Alibaba Cloud com versões abertas voltadas para análise financeira, matemática, tradução e geração de código. (Dados fictícios ilustrativos.)',
    usuarios: '~280 milhões',
    custoOperacao: 'R$ ~31 bilhões',
    metricasDeclaradas: 8,
    co2_2024: 1.02,
    co2_2025: 0.24,
    wh_2024: 5.3,
    wh_2025: 0.39,
    ml_2024: 6.1,
    ml_2025: 0.48,
    mediaPoluentes: 45,
    mediaEnergia: 44,
    mediaAgua: 11,
    aguaRepostaPct: 50,
    consumoSetorPct: 22,
    crescEnergiaUltAno: 34,
    crescEmissoes2019: 67,
    crescEnergia2019: 198,
    metaAgua2030: 100,
    energiaLimpaPct: 52,
    acertoSimples: 84,
    acertoPrevencao: 57,
    acertoTecnico: 42,
    usoDiario: 45,
    uso20Tarefas: 35,
    usoMassivo: 4,
    openWeights: true,
    gratuito: true,
    localOffline: true,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['10', 'Suporte multilíngue amplo que reduz barreiras de acesso em idiomas menos representados.'],
      ['9', 'Disponibilização de variantes abertas para pesquisa e aplicações industriais.'],
      ['8', 'Apoio à automação de relatórios financeiros e engenharia de software.'],
    ],
  },
  {
    id: 'watsonx',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Plataforma empresarial da IBM com foco em governança de dados, explicabilidade, rastreabilidade de datasets e aplicações auditáveis em saúde e indústria. (Dados fictícios ilustrativos.)',
    usuarios: '~95 milhões',
    custoOperacao: 'R$ ~27 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 0.78,
    co2_2025: 0.18,
    wh_2024: 3.9,
    wh_2025: 0.28,
    ml_2024: 4.4,
    ml_2025: 0.35,
    mediaPoluentes: 38,
    mediaEnergia: 51,
    mediaAgua: 11,
    aguaRepostaPct: 79,
    consumoSetorPct: 16,
    crescEnergiaUltAno: 24,
    crescEmissoes2019: 48,
    crescEnergia2019: 155,
    metaAgua2030: 120,
    energiaLimpaPct: 76,
    acertoSimples: 87,
    acertoPrevencao: 69,
    acertoTecnico: 54,
    usoDiario: 48,
    uso20Tarefas: 41,
    usoMassivo: 5,
    openWeights: true,
    gratuito: false,
    localOffline: true,
    dadosBrasil: true,
    buscaWeb: false,
    odsList: [
      ['3', 'Apoio a sistemas hospitalares com trilhas de auditoria e proteção de prontuários.'],
      ['16', 'Ferramentas dedicadas de governança, detecção de vieses e conformidade regulatória.'],
      ['12', 'Otimização de cadeias produtivas e gestão eficiente de recursos corporativos.'],
    ],
  },
  {
    id: 'medpalm',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Modelo clínico especializado do Google DeepMind voltado para literatura médica, triagem de informações de saúde e avaliação rigorosa em exames médicos. (Dados fictícios ilustrativos.)',
    usuarios: '~40 milhões',
    custoOperacao: 'R$ ~15 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 0.92,
    co2_2025: 0.15,
    wh_2024: 4.8,
    wh_2025: 0.26,
    ml_2024: 5.5,
    ml_2025: 0.31,
    mediaPoluentes: 41,
    mediaEnergia: 48,
    mediaAgua: 11,
    aguaRepostaPct: 76,
    consumoSetorPct: 18,
    crescEnergiaUltAno: 26,
    crescEmissoes2019: 55,
    crescEnergia2019: 170,
    metaAgua2030: 120,
    energiaLimpaPct: 79,
    acertoSimples: 91,
    acertoPrevencao: 78,
    acertoTecnico: 67,
    usoDiario: 35,
    uso20Tarefas: 29,
    usoMassivo: 3,
    openWeights: false,
    gratuito: false,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: false,
    odsList: [
      ['3', 'Apoio à síntese de evidências clínicas e redução de tempo em pesquisas médicas.'],
      ['10', 'Potencial de ampliar o acesso à informação médica confiável em regiões remotas.'],
      ['17', 'Validação em parceria com hospitais, universidades e conselhos médicos internacionais.'],
    ],
  },
  {
    id: 'cohere',
    pais: 'Canadá',
    paisCode: 'CA',
    descricaoLonga:
      'Modelo corporativo Command R+ da Cohere especializado em recuperação aumentada (RAG), citação precisa de documentos internos e implantação privada. (Dados fictícios ilustrativos.)',
    usuarios: '~85 milhões',
    custoOperacao: 'R$ ~11 bilhões',
    metricasDeclaradas: 9,
    co2_2024: 0.85,
    co2_2025: 0.21,
    wh_2024: 4.3,
    wh_2025: 0.33,
    ml_2024: 4.9,
    ml_2025: 0.41,
    mediaPoluentes: 39,
    mediaEnergia: 50,
    mediaAgua: 11,
    aguaRepostaPct: 71,
    consumoSetorPct: 17,
    crescEnergiaUltAno: 25,
    crescEmissoes2019: 51,
    crescEnergia2019: 162,
    metaAgua2030: 110,
    energiaLimpaPct: 74,
    acertoSimples: 85,
    acertoPrevencao: 62,
    acertoTecnico: 49,
    usoDiario: 43,
    uso20Tarefas: 37,
    usoMassivo: 4,
    openWeights: true,
    gratuito: false,
    localOffline: true,
    dadosBrasil: false,
    buscaWeb: true,
    odsList: [
      ['16', 'Citações granulares por trecho documental que aumentam a auditabilidade jurídica.'],
      ['9', 'Infraestrutura empresarial privada com proteção reforçada contra vazamento de dados.'],
      ['8', 'Apoio à análise contratual e conformidade regulatória em grande escala.'],
    ],
  },
  {
    id: 'khanmigo',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Tutor educacional desenvolvido pela Khan Academy com diretrizes pedagógicas socráticas que orientam estudantes passo a passo sem entregar respostas prontas. (Dados fictícios ilustrativos.)',
    usuarios: '~32 milhões',
    custoOperacao: 'R$ ~4,5 bilhões',
    metricasDeclaradas: 10,
    co2_2024: 0.64,
    co2_2025: 0.12,
    wh_2024: 3.1,
    wh_2025: 0.19,
    ml_2024: 3.8,
    ml_2025: 0.24,
    mediaPoluentes: 35,
    mediaEnergia: 54,
    mediaAgua: 11,
    aguaRepostaPct: 72,
    consumoSetorPct: 13,
    crescEnergiaUltAno: 19,
    crescEmissoes2019: 38,
    crescEnergia2019: 128,
    metaAgua2030: 115,
    energiaLimpaPct: 70,
    acertoSimples: 89,
    acertoPrevencao: 71,
    acertoTecnico: 56,
    usoDiario: 58,
    uso20Tarefas: 46,
    usoMassivo: 6,
    openWeights: false,
    gratuito: true,
    localOffline: false,
    dadosBrasil: true,
    buscaWeb: false,
    odsList: [
      ['4', 'Tutoria personalizada para estudantes e apoio direto no planejamento de aulas para professores.'],
      ['10', 'Programas subsidiados para redes públicas de ensino reduzirem desigualdades educacionais.'],
      ['17', 'Parcerias abertas com secretarias de educação e instituições sem fins lucrativos.'],
    ],
  },
  {
    id: 'bloomberggpt',
    pais: 'Estados Unidos',
    paisCode: 'US',
    descricaoLonga:
      'Modelo proprietário de 50 bilhões de parâmetros treinado pela Bloomberg sobre décadas de dados financeiros proprietários e notícias de mercado. (Dados fictícios ilustrativos.)',
    usuarios: '~18 milhões',
    custoOperacao: 'R$ ~12 bilhões',
    metricasDeclaradas: 5,
    co2_2024: 1.54,
    co2_2025: 1.12,
    wh_2024: 6.2,
    wh_2025: 3.9,
    ml_2024: 8.4,
    ml_2025: 6.1,
    mediaPoluentes: 52,
    mediaEnergia: 35,
    mediaAgua: 13,
    aguaRepostaPct: 38,
    consumoSetorPct: 31,
    crescEnergiaUltAno: 33,
    crescEmissoes2019: 74,
    crescEnergia2019: 188,
    metaAgua2030: 90,
    energiaLimpaPct: 44,
    acertoSimples: 81,
    acertoPrevencao: 53,
    acertoTecnico: 45,
    usoDiario: 39,
    uso20Tarefas: 32,
    usoMassivo: 3,
    openWeights: false,
    gratuito: false,
    localOffline: false,
    dadosBrasil: false,
    buscaWeb: false,
    odsList: [
      ['8', 'Apoio à análise de risco de mercado, relatórios ESG e transparência corporativa financeira.'],
      ['9', 'Processamento especializado de séries históricas e documentos regulatórios do setor financeiro.'],
    ],
  },
];

function buildSyntheticDetail(spec: SyntheticSpec): ModeloDetalhe {
  const cat = MODELOS_CATALOGO.find((m) => m.id === spec.id)!;

  const co2H24 = Math.max(8, Math.round((spec.co2_2024 / 2.4) * 250));
  const co2H25 = Math.max(8, Math.round((spec.co2_2025 / 2.4) * 250));
  const whH24 = Math.max(8, Math.round((spec.wh_2024 / 8) * 255));
  const whH25 = Math.max(8, Math.round((spec.wh_2025 / 8) * 255));
  const mlH24 = Math.max(8, Math.round((spec.ml_2024 / 13.4) * 255));
  const mlH25 = Math.max(8, Math.round((spec.ml_2025 / 13.4) * 255));

  const declaredCount =
    cat.transparencia === 'Muito transparente'
      ? 28
      : Math.min(31, Math.max(8, Math.round((spec.metricasDeclaradas / 12) * 32)));
  const resolvedNivel = getTransparenciaNivel(declaredCount, ALL_32_METRIC_TOPICS.length);
  const tMeta = getTransparencyMeta(resolvedNivel);
  const criterios: CriteriaRow[] = ALL_32_METRIC_TOPICS.map((topic, idx) => {
    const isDeclared = idx < declaredCount;
    return {
      criterio: topic,
      declarado: isDeclared ? 'Sim' : 'Não',
      anos: isDeclared ? '2024, 2025' : '—',
    };
  });

  return {
    id: cat.id,
    nome: cat.nome,
    empresa: cat.empresa,
    setor: cat.setor,
    dataLancamento: cat.dataLancamento,
    pais: spec.pais,
    paisCode: spec.paisCode,
    logo: cat.logo,
    logoAlt: cat.logoAlt,
    descricaoLonga: spec.descricaoLonga,
    kpis: [
      { legenda: 'Usuários anuais', numero: spec.usuarios },
      { legenda: 'Custo de operação e manutenção', numero: spec.custoOperacao },
      { legenda: 'Dono da IA', numero: cat.empresa },
    ],
    transparencia: resolvedNivel,
    transparenciaTexto: tMeta.texto,
    transparenciaCorClass: tMeta.corClass,
    metricasDeclaradas: declaredCount,
    metricasTotal: ALL_32_METRIC_TOPICS.length,
    criterios,
    ambiental: {
      promptCharts: [
        {
          title: 'Emissão de CO2 por prompt (gramas)',
          yLabels: ['2,4g', '2,2g', '2,0g', '1,8g', '1,6g', '1,4g', '1,2g', '1,0g'],
          bars: [
            { year: '2020' },
            { year: '2021' },
            { year: '2022' },
            { year: '2023' },
            { year: '2024', value: `${spec.co2_2024.toFixed(2).replace('.', ',')}g`, heightPx: co2H24 },
            { year: '2025', value: `${spec.co2_2025.toFixed(2).replace('.', ',')}g`, heightPx: co2H25 },
            { year: '2026' },
          ],
        },
        {
          title: 'Consumo elétrico por prompt (Watt hora)',
          yLabels: ['8Wh', '7Wh', '6Wh', '5Wh', '4Wh', '3Wh', '2Wh', '1Wh'],
          bars: [
            { year: '2020' },
            { year: '2021' },
            { year: '2022' },
            { year: '2023' },
            { year: '2024', value: `${spec.wh_2024.toFixed(2).replace('.', ',')}Wh`, heightPx: whH24 },
            { year: '2025', value: `${spec.wh_2025.toFixed(2).replace('.', ',')}Wh`, heightPx: whH25 },
            { year: '2026' },
          ],
        },
        {
          title: 'Consumo hídrico por prompt (mililitros)',
          yLabels: ['13,40ml', '11,60ml', '9,80ml', '8ml', '6,20ml', '4,40ml', '3,60ml', '1,80ml'],
          bars: [
            { year: '2020' },
            { year: '2021' },
            { year: '2022' },
            { year: '2023' },
            { year: '2024', value: `${spec.ml_2024.toFixed(2).replace('.', ',')}ml`, heightPx: mlH24 },
            { year: '2025', value: `${spec.ml_2025.toFixed(2).replace('.', ',')}ml`, heightPx: mlH25 },
            { year: '2026' },
          ],
        },
      ],
      donuts: [
        {
          title: 'Média dos poluentes e gastos de todos os anos',
          slices: [
            { label: 'Poluentes', percent: spec.mediaPoluentes, color: 'var(--cta-70)', legendBgClass: 'bg-[var(--cta-70)]' },
            { label: 'Energia', percent: spec.mediaEnergia, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
            { label: 'Água', percent: spec.mediaAgua, color: '#405fa4', legendBgClass: 'bg-[#405fa4]' },
          ],
        },
        {
          title: 'Reposição de água doce (2025)',
          slices: [
            { label: 'Água reposta', percent: spec.aguaRepostaPct, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
            { label: 'Não reposta', percent: 100 - spec.aguaRepostaPct, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
          ],
        },
      ],
    },
    acesso: {
      qa: [
        { q: 'Gratuito?', a: spec.gratuito ? 'Sim' : 'Não', highlight: false },
        { q: 'Funciona via navegador e aplicativo?', a: 'Sim', highlight: true },
        { q: 'Tem plano pago?', a: 'Sim', highlight: true },
        { q: 'Há possibilidade de integração?', a: 'Sim', highlight: false },
        { q: 'Funciona localmente sem internet?', a: spec.localOffline ? 'Sim' : 'Não', highlight: true },
        { q: 'Armazena dados corporativos no Brasil?', a: spec.dadosBrasil ? 'Sim' : 'Não', highlight: false },
      ],
    },
    recursos: {
      donut1: {
        title: 'Consumo de energia dos data centers vs. setor',
        slices: [
          { label: `Consumo ${cat.empresa}`, percent: spec.consumoSetorPct, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Economia frente ao setor', percent: 100 - spec.consumoSetorPct, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
      bar1: {
        title: 'Crescimento de demanda elétrica e emissões (%)',
        yLabels: ['280%', '245%', '210%', '175%', '140%', '105%', '70%', '35%'],
        bars: [
          { label: 'Últ. ano (energia)', value: `+${spec.crescEnergiaUltAno}%`, heightPx: Math.round((spec.crescEnergiaUltAno / 280) * 276) },
          { label: 'Emissões (2019+)', value: `+${spec.crescEmissoes2019}%`, heightPx: Math.round((spec.crescEmissoes2019 / 280) * 276) },
          { label: 'Energia (2019+)', value: `+${spec.crescEnergia2019}%`, heightPx: Math.round((spec.crescEnergia2019 / 280) * 276) },
        ],
      },
      bar2: {
        title: 'Reposição de água doce vs. meta 2030 (%)',
        yLabels: ['160%', '140%', '120%', '100%', '80%', '60%', '40%', '20%'],
        bars: [
          { label: '2025', value: `${spec.aguaRepostaPct}%`, heightPx: Math.round((spec.aguaRepostaPct / 160) * 276) },
          { label: 'Meta 2030', value: `${spec.metaAgua2030}%`, heightPx: Math.round((spec.metaAgua2030 / 160) * 276) },
        ],
      },
      donut2: {
        title: 'Emissões com energia limpa',
        slices: [
          { label: 'Emissões limpas', percent: spec.energiaLimpaPct, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Emissões normais', percent: 100 - spec.energiaLimpaPct, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
    },
    dados: {
      qa: [
        { q: 'Usa dados públicos e licenciados no treino?', a: 'Sim', highlight: false },
        { q: 'Utiliza busca na web em tempo real?', a: spec.buscaWeb ? 'Sim' : 'Não', highlight: true },
        { q: 'Conversas gratuitas treinam o modelo?', a: spec.gratuito ? 'Sim' : 'Não', highlight: true },
        { q: 'Requer atribuição à ferramenta?', a: 'Não', highlight: false },
        { q: 'Permite desativar histórico de treino?', a: spec.metricasDeclaradas >= 7 ? 'Sim' : 'Não', highlight: false },
        { q: 'Em caso de integração, utiliza seus arquivos para treinamento?', a: 'Não', highlight: true },
      ],
    },
    resultados: {
      bar1: {
        title: 'Taxa de acerto por complexidade do tema (%)',
        yLabels: ['120%', '105%', '90%', '75%', '60%', '45%', '30%', '15%'],
        bars: [
          { label: 'Simples / CDC', value: `${spec.acertoSimples}%`, heightPx: Math.round((spec.acertoSimples / 120) * 276) },
          { label: 'Prevenção (saúde)', value: `${spec.acertoPrevencao}%`, heightPx: Math.round((spec.acertoPrevencao / 120) * 276) },
          { label: 'Dir. técnicas (saúde)', value: `${spec.acertoTecnico}%`, heightPx: Math.round((spec.acertoTecnico / 120) * 276) },
        ],
      },
      bar2: {
        title: 'Uso no mercado de trabalho — Jul/2026 (%)',
        yLabels: ['80%', '70%', '60%', '50%', '40%', '30%', '20%', '10%'],
        bars: [
          { label: 'Uso diário', value: `${spec.usoDiario}%`, heightPx: Math.round((spec.usoDiario / 80) * 276) },
          { label: '~20% das tarefas', value: `${spec.uso20Tarefas}%`, heightPx: Math.round((spec.uso20Tarefas / 80) * 276) },
          { label: 'Uso massivo (>75%)', value: `${spec.usoMassivo}%`, heightPx: Math.max(10, Math.round((spec.usoMassivo / 80) * 276)) },
        ],
      },
      donut1: {
        title: 'Precisão ao responder questões',
        slices: [
          { label: 'Acerto', percent: spec.acertoPrevencao, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Erro / imprecisão', percent: 100 - spec.acertoPrevencao, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
      donut2: {
        title: 'Precisão geral do modelo',
        slices: [
          { label: 'Acerto', percent: spec.acertoTecnico, color: '#09006b', legendBgClass: 'bg-[#09006b]' },
          { label: 'Erro / imprecisão', percent: 100 - spec.acertoTecnico, color: '#babbff', legendBgClass: 'bg-[#babbff]', darkText: true },
        ],
      },
    },
    desenvolvimento: {
      qa: [
        { q: 'Processa texto, áudio, imagem e vídeo?', a: 'Sim', highlight: false },
        { q: 'Possui janela de contexto estendida?', a: 'Sim', highlight: true },
        { q: 'Coordena múltiplos agentes?', a: spec.metricasDeclaradas >= 7 ? 'Sim' : 'Não', highlight: true },
        { q: 'Integra-se a ferramentas de produtividade?', a: 'Sim', highlight: false },
        { q: 'Exige revisão humana?', a: 'Sim', highlight: false },
        { q: 'Divulga código-fonte ou pesos do modelo?', a: spec.openWeights ? 'Sim' : 'Não', highlight: true },
      ],
    },
    ods: {
      chips: ['ODS Ambientais', 'Infraestrutura', 'Parcerias (ONU)'],
      items: spec.odsList.map(([num, desc]) => makeOds(num, desc)),
    },
  };
}

export const MODELOS_DETALHES: Record<string, ModeloDetalhe> = {
  gemini: GEMINI_DETAIL,
  chatgpt: CHATGPT_DETAIL,
  ...Object.fromEntries(SYNTHETIC_SPECS.map((spec) => [spec.id, buildSyntheticDetail(spec)])),
};

export function getModeloDetalhe(id: string): ModeloDetalhe {
  return MODELOS_DETALHES[id] ?? GEMINI_DETAIL;
}
