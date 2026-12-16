import type { Locale } from './LanguageContext';
import type { SetorModelo, TransparenciaNivel } from '../data/modelos';
import type { TemaFonte, TipoFonte } from '../data/fontes';

export type TranslationSchema = {
  meta: {
    documentTitle: string;
  };
  nav: {
    home: string;
    modelos: string;
    fontes: string;
    dados: string;
    sobre: string;
    compararModelo: string;
    selectLanguage: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    mobileNavLabel: string;
  };
  footer: {
    description: string;
    navLabel: string;
    copyright: string;
  };
  starRating: {
    sectionLabel: string;
    title: string;
    description: string;
    radioGroupLabel: string;
    starSingular: string;
    starPlural: string;
    submitted: (rating: number) => string;
    submitButton: string;
  };
  home: {
    subtitleLine1: string;
    subtitleLine2: string;
    heroLead: string;
    ctaCompare: string;
    ctaAllModels: string;
    scrollToAreas: string;
    grandesAreasLabel: string;
    grandesAreas: { titulo: string; imageAlt: string }[];
    dadosGlobaisTitle: string;
    kpis: { numero: string; legenda: string }[];
    donuts: { titulo: string; slices: string[] }[];
    ctaAllData: string;
    fontesTitle: string;
    fontesPreview: { titulo: string; imageAlt: string }[];
    ctaAllSources: string;
    iniciativaTitle: string;
    iniciativaImgAlt: string;
    iniciativaBody: string;
    ctaAbout: string;
    valoresTitle: string;
    valores: { titulo: string; descricao: string }[];
    origemDadosTitle: string;
    origemDadosBody: string;
    origemDadosImgAlt: string;
    curadoriaTitle: string;
    curadoria: { titulo: string; descricao: string }[];
  };
  sobre: {
    title: string;
    intro: string;
    valoresTitle: string;
    historiaTitle: string;
    historiaP1: string;
    historiaP2: string;
    historiaImg1Alt: string;
    historiaImg2Alt: string;
    historiaP3: string;
    impactoTitle: string;
    impactoKpis: { numero: string; legenda: string }[];
    parceirosTitle: string;
    utfprAlt: string;
  };
  modelos: {
    title: string;
    intro: string;
    searchPlaceholder: string;
    filtersLabel: string;
    sectorPlaceholder: string;
    sortPlaceholder: string;
    allSectors: string;
    sortOptions: {
      recent: string;
      transparent: string;
      alpha: string;
    };
    gridViewLabel: string;
    listViewLabel: string;
    recentTitle: string;
    allTitle: string;
    launchedOn: string;
    sectors: Record<SetorModelo, string>;
    transparency: Record<TransparenciaNivel, string>;
    transparencyBanner: Record<TransparenciaNivel, string>;
  };
  fontes: {
    title: string;
    intro: string;
    searchPlaceholder: string;
    filtersLabel: string;
    themePlaceholder: string;
    typeOrderPlaceholder: string;
    allThemes: string;
    orderOptions: {
      recent: string;
      reports: string;
      articles: string;
      portals: string;
      alpha: string;
    };
    recentTitle: string;
    allTitle: string;
    publishedOn: string;
    themes: Record<TemaFonte, string>;
    typeBadges: Record<TipoFonte, string>;
  };
  dados: {
    title: string;
    intro: string;
    kpis: { numero: string; legenda: string }[];
    totalInvestmentsTitle: string;
    investmentChartAria: string;
    investmentSeries: {
      infra: string;
      privado: string;
      generativa: string;
    };
    formatBillionsTooltip: (val: unknown) => string;
    formatBillionsAxis: (val: number) => string;
    investmentTitle: string;
    investmentP1: string;
    investmentP2: string;
    ctaAllModels: string;
    waterConsumptionTitle: string;
    waterConsumptionIntro: string;
    largestModelsTitle: string;
    largestModelsP1: string;
    largestModelsP2: string;
    spendingChartTitle: string;
    spendingChartAria: string;
    formatSpendingTooltip: (name: string, val: number) => string;
    formatSpendingBarLabel: (val: number) => string;
    formatSpendingAxis: (val: number) => string;
    heatmapTitle: string;
    heatmapIntro: string;
    regions: {
      all: string;
      na: string;
      eu: string;
      apac: string;
      latam: string;
    };
    heatmap: {
      ariaLabel: (region: string) => string;
      zoomIn: string;
      zoomOut: string;
      resetZoom: string;
      highConc: string;
      medConc: string;
      lowConc: string;
      hint: string;
      estCapacity: string;
      mainPlayers: string;
      seriesHeat: string;
      seriesHubs: string;
    };
    globalInvestmentsTitle: string;
    globalInvestmentsIntro: string;
    globalInvestmentsBars: { value: string; label: string }[];
  };
  modeloAberto: {
    launchDate: string;
    countryOfOrigin: string;
    flagAlt: (country: string) => string;
    compareThisModel: string;
    thisModelIs: string;
    metricsOf: (declared: number, total: number) => string;
    metricsCount: (declared: number, total: number) => string;
    criteriaFootnote: string;
    colCriterion: string;
    colDeclared: string;
    colYears: string;
    showLess: string;
    showMore: (remaining: number) => string;
    viewDataSectionTitle: string;
    notDeclared: string;
    dataNotDeclared: string;
    barChartAria: (title: string) => string;
    donutChartAria: (title: string) => string;
    yes: string;
    no: string;
    partial: string;
    partialMmlu: string;
    hallucinationNotDeclared: string;
    areas: {
      ambiental: { title: string; chips: string[] };
      acesso: { title: string; chips: string[] };
      recursos: { title: string; chips: string[] };
      dados: { title: string; chips: string[] };
      resultados: { title: string; chips: string[] };
      desenvolvimento: { title: string; chips: string[] };
      ods: { title: string; chips: string[] };
    };
    odsChipsMap: Record<string, string>;
    kpiLegends: Record<string, string>;
    metricTopics: Record<string, string>;
    chartTitles: Record<string, string>;
    chartLabels: Record<string, string>;
    qaQuestions: Record<string, string>;
    countries: Record<string, string>;
    odsCatalog: Record<string, { tag: string; title: string }>;
    ods7EducationTitle: string;
    ods7EducationTag: string;
  };
  comparar: {
    title: string;
    intro: string;
    selectFirstModel: string;
    selectSecondModel: string;
    launchedOn: string;
    verdictTitle: string;
    sameModelLine1: (name: string) => string;
    sameModelLine2: string;
    moreTransparent: (winner: string, wDec: number, wTot: number, lDec: number, lTot: number) => string;
    transparencyTie: (dec: number, tot: number) => string;
    moreSustainable: (winner: string) => string;
    equivalentSustainability: string;
    higherAccuracy: (winner: string, wAcc: number, lAcc: number) => string;
    transparencyComparisonTitle: string;
    declaredMetricsPct: (dec: number, tot: number, pct: number) => string;
    dataComparisonTitle: string;
    criterionCol: string;
    barComparisonAria: (title: string, left: string, right: string) => string;
    target2030: string;
    sdgCount: (count: number) => string;
    sdgPrefix: string;
    areas: {
      ambiental: { title: string; chips: string[] };
      acesso: { title: string; chips: string[] };
      recursos: { title: string; chips: string[] };
      dados: { title: string; chips: string[] };
      resultados: { title: string; chips: string[] };
      desenvolvimento: { title: string; chips: string[] };
      ods: { title: string; chips: string[] };
    };
  };
};

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  pt: {
    meta: {
      documentTitle: 'Transparênc.IA — Portal de Transparência sobre IA',
    },
    nav: {
      home: 'Home',
      modelos: 'Modelos',
      fontes: 'Fontes',
      dados: 'Dados',
      sobre: 'Sobre',
      compararModelo: 'Comparar modelo',
      selectLanguage: 'Selecionar idioma',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      mainNavLabel: 'Navegação principal',
      mobileNavLabel: 'Navegação mobile',
    },
    footer: {
      description:
        'Portal de transparência de informações sobre modelos de inteligências artificiais, focado na disponibilização de dados precisos sobre as tecnologias.',
      navLabel: 'Links do rodapé',
      copyright: '© 2026, Todos os direitos reservados.',
    },
    starRating: {
      sectionLabel: 'Avaliação de experiência',
      title: 'Como foi sua experiência com essa tela?',
      description:
        'A nota é sobre a busca e a navegação, não sobre as soluções listadas. Depois de escolher, você pode explicar o motivo, se quiser.',
      radioGroupLabel: 'Nota de 1 a 5 estrelas',
      starSingular: 'estrela',
      starPlural: 'estrelas',
      submitted: (rating) => `Avaliação registrada (${rating}/5). Obrigado!`,
      submitButton: 'Enviar avaliação',
    },
    home: {
      subtitleLine1:
        'Portal de transparência de informações sobre modelos de inteligências artificiais,',
      subtitleLine2: 'focado na disponibilização de dados precisos sobre as tecnologias.',
      heroLead:
        'No portal você poderá navegar por entre os modelos de inteligências artificiais, podendo analisar os seus dados e compará-las.',
      ctaCompare: 'Comparar modelos',
      ctaAllModels: 'Ver todos os modelos',
      scrollToAreas: 'Rolar para Grandes Áreas',
      grandesAreasLabel: 'Grandes áreas',
      grandesAreas: [
        {
          titulo: 'Impacto ambiental e sustentabilidade',
          imageAlt: 'Turbinas eólicas gerando energia limpa em campo verde',
        },
        {
          titulo: 'Recursos e infraestrutura',
          imageAlt: 'Rack de servidores moderno com iluminação azul em data center',
        },
        {
          titulo: 'Resultados e desempenho',
          imageAlt: 'Gráficos e métricas de análise de desempenho em tela de laptop',
        },
        {
          titulo: 'Impacto social e humano',
          imageAlt: 'Equipe diversa colaborando com tecnologia digital em escritório moderno',
        },
        {
          titulo: 'Desenvolvimento e funcionamento',
          imageAlt: 'Desenvolvedor programando código-fonte em monitores escuros',
        },
        {
          titulo: 'Acesso e distribuição',
          imageAlt: 'Pessoa utilizando notebook para acesso digital conectado',
        },
        {
          titulo: 'Dados e propriedade intelectual',
          imageAlt: 'Biblioteca moderna organizada representando conhecimento estruturado e arquivos',
        },
        {
          titulo: 'Privacidade e segurança',
          imageAlt: 'Notebook exibindo ícone de cadeado digital de segurança e privacidade',
        },
      ],
      dadosGlobaisTitle: 'Dados globais',
      kpis: [
        { numero: 'R$ 195 bi', legenda: 'Custo de operação e manutenção' },
        { numero: 'R$ 2,2 tri', legenda: 'Custo de hardware e infraestrutura' },
        { numero: 'R$ 550 mi', legenda: 'Custo de treinamento' },
        { numero: 'R$ 1,4 tri', legenda: 'Investimento privado global em IA' },
      ],
      donuts: [
        {
          titulo: 'Emissão de carbono',
          slices: ['Energia', 'Indústria', 'Agropecuária', 'Transportes'],
        },
        {
          titulo: 'Consumo de energia',
          slices: ['Indústria', 'Residencial', 'Comercial', 'TI e outros'],
        },
        {
          titulo: 'Consumo de água',
          slices: ['Agricultura', 'Indústria', 'Uso urbano'],
        },
      ],
      ctaAllData: 'Ver todos os dados',
      fontesTitle: 'Fontes',
      fontesPreview: [
        {
          titulo:
            'Stanford AI Index Report 2025: panorama global de investimentos, custos e transparência em IA',
          imageAlt: 'Infraestrutura de servidores e cabos de rede iluminados em azul índigo',
        },
        {
          titulo: 'IEA — Energy and AI: consumo elétrico e hídrico de data centers até 2030',
          imageAlt:
            'Vista aérea de painéis solares flutuantes sobre a água para energia sustentável',
        },
        {
          titulo: 'Stanford CRFM — Foundation Model Transparency Index (FMTI)',
          imageAlt:
            'Documentos científicos, gráficos e relatórios de governança sobre mesa de pesquisa',
        },
      ],
      ctaAllSources: 'Ver todas as fontes',
      iniciativaTitle: 'A iniciativa',
      iniciativaImgAlt:
        'Jovem equipe de design e pesquisa colaborando com notebooks e documentos',
      iniciativaBody:
        'O Transparênc.IA é um portal de acesso às informações sobre as inteligências artificiais. A organização tem como propósito oferecer a transparência de dados importantes relacionados a essas ferramentas, para que os usuários possam fazer o balanço crítico das IAs que utilizam. Por meio de pesquisas intensas, a iniciativa busca apresentar as informações de maneira coerente e com clareza.',
      ctaAbout: 'Sobre a iniciativa',
      valoresTitle: 'Valores',
      valores: [
        { titulo: 'Transparência', descricao: 'Dados claros sobre como cada IA funciona' },
        {
          titulo: 'Responsabilidade',
          descricao: 'Análise crítica de impactos sociais e ambientais',
        },
        { titulo: 'Privacidade', descricao: 'Clareza sobre coleta e uso de dados pessoais' },
        { titulo: 'Equidade', descricao: 'Acesso democrático à informação sobre IA' },
        { titulo: 'Segurança', descricao: 'Foco em práticas confiáveis e auditáveis' },
        { titulo: 'Colaboração', descricao: 'Pesquisa aberta com comunidade e academia' },
      ],
      origemDadosTitle: 'De onde vem os dados',
      origemDadosBody:
        'Como um dos principais objetivos da iniciativa é oferecer dados claros e totalmente transparentes, as informações contidas no site são originárias de pesquisas intensas e confiáveis. Assim, os dados obtidos vêm de portais focados em assuntos de tecnologias, artigos científicos e de descrições dadas pelas empresas de IA.',
      origemDadosImgAlt:
        'Visualização de grafo de rede com linhas e nós luminosos em azul índigo',
      curadoriaTitle: 'Curadoria',
      curadoria: [
        {
          titulo: 'Origem',
          descricao: 'Artigos científicos, relatórios oficiais e bases públicas',
        },
        {
          titulo: 'Atualidade',
          descricao: 'Priorização de dados recentes e histórico anual',
        },
        {
          titulo: 'Relevância',
          descricao: 'Métricas de impacto ambiental, social e governança',
        },
        {
          titulo: 'Verificação',
          descricao: 'Checagem cruzada e sinalização de dados omitidos',
        },
      ],
    },
    sobre: {
      title: 'Sobre a iniciativa',
      intro:
        'O Transparênc.IA é um portal de acesso às informações sobre as inteligências artificiais. A organização tem como propósito oferecer a transparência de dados importantes relacionados a essas ferramentas, para que os usuários possam fazer o balanço crítico das IAs que utilizam. Por meio de pesquisas intensas, a iniciativa busca apresentar as informações de maneira coerente e com clareza.',
      valoresTitle: 'Nossos valores',
      historiaTitle: 'História',
      historiaP1:
        'O projeto se originou da intenção de proporcionar uma fonte confiável de informações sobre inteligências artificiais. O grupo fundador da iniciativa compõe estudantes de design, e comumente em seus trabalhos e estudos o assunto da inteligência artificial é debatido: Será que realmente é uma boa ideia se aliar a essa ferramenta?',
      historiaP2:
        'Por meio de pesquisas sobre as diversas áreas do Design, foi percebido que a integração da IA nesses meios já não era evitável. Softwares contam com cada vez mais funções generativas, portais de pesquisa utilizam IAs para suas informações e até mesmo a ferramenta passou a auxiliar aspectos de trabalho dos designers, assim como em diferentes profissões. Então, tendo em vista atividades cada vez mais integradas com a inteligência artificial, as incertezas a respeito de seus impactos também aumentaram.',
      historiaImg1Alt:
        'Estudantes e designers colaborando ao redor de notebooks em um estúdio moderno',
      historiaImg2Alt:
        'Pesquisadores e profissionais analisando gráficos e dados em equipe ao redor de uma mesa',
      historiaP3:
        'Assim, a ideia do Transparênc.IA veio como uma solução para sanar as dúvidas frequentes sobre as IAs. Como um portal de transparência, o seu objetivo é oferecer o maior número de dados a respeito da IA, desde suas fontes de composição e datasets até os seus impactos sociais e ambientais. Sempre objetivando pela clareza dos dados, as informações obtidas são colocadas nas páginas, e as não divulgadas são classificadas como tal. Assim, o Transparênc.IA tem a intenção de que cada vez mais corporações, profissionais, e indivíduos em geral que utilizam as IAs possam ter as respostas que procuram sobre as ferramentas.',
      impactoTitle: 'Nosso impacto',
      impactoKpis: [
        { numero: '24+', legenda: 'Modelos analisados' },
        { numero: '85+', legenda: 'Fontes verificadas' },
        { numero: '420+', legenda: 'Dados publicados' },
        { numero: '12 mil', legenda: 'Pessoas alcançadas' },
        { numero: '1', legenda: 'Parceiro institucional' },
        { numero: '14', legenda: 'Países mapeados' },
      ],
      parceirosTitle: 'Parceiros',
      utfprAlt: 'Logotipo oficial da Universidade Tecnológica Federal do Paraná (UTFPR)',
    },
    modelos: {
      title: 'Modelos',
      intro:
        'O site contém um banco de modelos de IA, em que é possível acessar as suas informações. Acesse os modelos e descubra os dados que deseja sobre as inteligências artificiais.',
      searchPlaceholder: 'Pesquise por modelo',
      filtersLabel: 'Filtros:',
      sectorPlaceholder: 'Setor',
      sortPlaceholder: 'Ordenar por',
      allSectors: 'Todos os setores',
      sortOptions: {
        recent: 'Mais recentes',
        transparent: 'Mais transparentes',
        alpha: 'Ordem alfabética',
      },
      gridViewLabel: 'Visualização em grade',
      listViewLabel: 'Visualização em lista',
      recentTitle: 'Recentes',
      allTitle: 'Todos',
      launchedOn: 'Lançado em',
      sectors: {
        Geral: 'Geral',
        Saúde: 'Saúde',
        Educação: 'Educação',
        Justiça: 'Justiça',
        Finanças: 'Finanças',
      },
      transparency: {
        'Muito transparente': 'Muito transparente',
        Transparente: 'Transparente',
        'Transparência média': 'Transparência média',
        'Pouco transparente': 'Pouco transparente',
      },
      transparencyBanner: {
        'Muito transparente': 'Muito transparente!',
        Transparente: 'Transparente',
        'Transparência média': 'Transparência média',
        'Pouco transparente': 'Pouco transparente',
      },
    },
    fontes: {
      title: 'Fonte de pesquisa',
      intro:
        'Na Transparênc.IA você tem acesso às fontes de dados sobre diversos assuntos que dizem respeito às inteligências artificiais. Contendo artigos científicos e portais sobre tecnologia, é possível encontrar as informações mais precisas sobre as ferramentas.',
      searchPlaceholder: 'Pesquise por fonte',
      filtersLabel: 'Filtros:',
      themePlaceholder: 'Tema',
      typeOrderPlaceholder: 'Tipo / Ordem',
      allThemes: 'Todos os temas',
      orderOptions: {
        recent: 'Mais recentes',
        reports: 'Relatórios',
        articles: 'Artigos',
        portals: 'Portais',
        alpha: 'Ordem alfabética',
      },
      recentTitle: 'Recentes',
      allTitle: 'Todos',
      publishedOn: 'Publicado em',
      themes: {
        Transparência: 'Transparência',
        Sustentabilidade: 'Sustentabilidade',
        Governança: 'Governança',
        Dados: 'Dados',
        Educação: 'Educação',
      },
      typeBadges: {
        Relatório: 'Relatório oficial',
        Artigo: 'Artigo científico',
        Portal: 'Portal técnico',
      },
    },
    dados: {
      title: 'Dados globais',
      intro:
        'Os dados a respeito das inteligências artificiais no site correspondem a valores de todo o mundo. Com as fontes mais recentes, sobre diferentes países, o Transparênc.IA reúne as informações de um contexto global, prezando pela atualização dos números e pelo registro de anos anteriores. Por meio desses comparativos, é possível fazer um balanço crítico dos impactos que essas tecnologias geram.',
      kpis: [
        { numero: 'R$ 195 bi', legenda: 'Custo de operação e manutenção' },
        { numero: 'R$ 2,2 tri', legenda: 'Custo de hardware e infraestrutura' },
        { numero: 'R$ 550 mi', legenda: 'Custo de treinamento' },
        { numero: 'R$ 1,4 tri', legenda: 'Investimento privado global em IA' },
        { numero: '460 TWh', legenda: 'Consumo elétrico anual de data centers' },
        { numero: '1,5%', legenda: 'Fatia da eletricidade global (IEA)' },
      ],
      totalInvestmentsTitle: 'Investimentos totais',
      investmentChartAria: 'Gráfico de evolução de investimentos totais em IA (2019–2026)',
      investmentSeries: {
        infra: 'Infraestrutura e chips',
        privado: 'Investimento privado',
        generativa: 'IA generativa',
      },
      formatBillionsTooltip: (val) => `R$ ${String(val)} bi`,
      formatBillionsAxis: (val) =>
        val === 0
          ? '0'
          : val >= 1000
            ? `${(val / 1000).toFixed(1).replace('.', ',')} tri`
            : `${val} bi`,
      investmentTitle: 'Investimento',
      investmentP1:
        'O investimento para construir uma inteligência artificial é separado para diferentes etapas. A maior parcela de custos para a empresa se refere às pesquisas da IA, seus testes de arquitetura e treinamentos preliminares para o funcionamento. Uma parte significativamente menor é destinada para o treino final de lançamento da ferramenta.',
      investmentP2:
        'Para garantir o investimento, as empresas responsáveis se aliam a acionistas que investem na pesquisa. No entanto, nem sempre o investimento em modelos mais avançados traz um retorno aos custos.',
      ctaAllModels: 'Ver todos os modelos',
      waterConsumptionTitle: 'Consumo hídrico dos maiores modelos',
      waterConsumptionIntro:
        'Para o funcionamento de seus Datasets, as empresas de inteligências artificiais precisam realizar um grande consumo hídrico. Os dados dos seguintes gráficos são referentes ao consumo de dois dos maiores modelos de IAs: ChatGPT e Gemini.',
      largestModelsTitle: 'Consumo dos maiores modelos',
      largestModelsP1:
        'Os dados referentes aos maiores modelos de IA mostram um alto consumo de recursos. Os dados hídricos descrevem uma grande utilização de água durante os seus funcionamentos, em que uma conversa simples de 20 a 50 perguntas usa o equivalente a uma garrafa de 500 ml.',
      largestModelsP2:
        'O mesmo valor para uma escala global de usuários mostra uma pegada hídrica significativa. Os valores de consumo de energia também relatam grande consumo, em que uma pergunta corresponde a cerca de 0.05 Wh. O mesmo número para os usuários de todo mundo soma a um consumo diário de 6kWh, energia capaz de acender 7,5 milhões de casas. Com futuros modelos que exigem ainda mais recursos, a projeção é que o consumo das IAs aumente.',
      spendingChartTitle: 'Gasto em reais das soluções com mais usuários',
      spendingChartAria:
        'Gráfico de barras de gasto estimado em reais das soluções com mais usuários',
      formatSpendingTooltip: (name, val) => `${name}: <b>R$ ${val} bi/ano</b>`,
      formatSpendingBarLabel: (val) => `${val} bi`,
      formatSpendingAxis: (val) => (val === 0 ? '0' : `${val} bi`),
      heatmapTitle: 'Mapa de calor',
      heatmapIntro:
        'O recurso do Mapa de Calor descreve o consumo realizado pelos principais Datacenters do globo. Por meio do comparativo, é possível analisar quais empresas estão com maiores pegadas ecológicas.',
      regions: {
        all: 'Todos os data centers',
        na: 'América do Norte',
        eu: 'Europa',
        apac: 'Ásia-Pacífico',
        latam: 'América Latina',
      },
      heatmap: {
        ariaLabel: (region) => `Mapa de calor interativo de data centers (${region})`,
        zoomIn: 'Aumentar zoom do mapa',
        zoomOut: 'Diminuir zoom do mapa',
        resetZoom: 'Centralizar mapa',
        highConc: 'Alta concentração',
        medConc: 'Média concentração',
        lowConc: 'Baixa concentração',
        hint: 'Arraste para mover · Use + / − para zoom · Passe o mouse nos pontos',
        estCapacity: 'Capacidade est.:',
        mainPlayers: 'Principais players:',
        seriesHeat: 'Calor',
        seriesHubs: 'Polos de Data Centers',
      },
      globalInvestmentsTitle: 'Investimentos globais (em reais/ano)',
      globalInvestmentsIntro:
        'As empresas de IAs realizam altos investimentos sobre suas tecnologias, desde seu funcionamento até seus impactos. Por meio dos gráficos é possível comparar os investimentos em inteligência artificial com outros grandes setores globais.',
      globalInvestmentsBars: [
        { value: '11,5 tri', label: 'Energia limpa' },
        { value: '8,2 tri', label: 'Saúde pública' },
        { value: '6,6 tri', label: 'Const. civil' },
        { value: '5,5 tri', label: 'Educação' },
        { value: '4,1 tri', label: 'Automóveis' },
        { value: '2,8 tri', label: 'Telecom' },
        { value: '2,2 tri', label: 'Infra. de IA' },
        { value: '1,4 tri', label: 'I.A. (privado)' },
        { value: '490 bi', label: 'Criptoativos' },
      ],
    },
    modeloAberto: {
      launchDate: 'Data de lançamento:',
      countryOfOrigin: 'País de origem:',
      flagAlt: (country) => `Bandeira de ${country}`,
      compareThisModel: 'Comparar este modelo',
      thisModelIs: 'Este modelo é: ',
      metricsOf: (dec, tot) => `${dec} de ${tot} métricas declaradas`,
      metricsCount: (dec, tot) => `${dec}/${tot} métricas`,
      criteriaFootnote:
        'Critério é dado como declarado somente caso existam dados do ano anterior ao atual',
      colCriterion: 'Critério',
      colDeclared: 'Declarado?',
      colYears: 'Ano das declarações',
      showLess: 'Ver menos',
      showMore: (rem) => `Ver mais (${rem} métricas)`,
      viewDataSectionTitle: 'Ver dados do modelo voltados a:',
      notDeclared: 'Não declarado',
      dataNotDeclared: 'Dado não declarado',
      barChartAria: (title) => `Gráfico de barras: ${title}`,
      donutChartAria: (title) => `Gráfico de rosca: ${title}`,
      yes: 'Sim',
      no: 'Não',
      partial: 'Parcial',
      partialMmlu: 'Parcial (MMLU)',
      hallucinationNotDeclared: 'Alucinação não declarada',
      areas: {
        ambiental: {
          title: 'Impacto ambiental e sustentabilidade',
          chips: [
            'Emissão de CO2 por prompt',
            'Consumo elétrico por prompt',
            'Consumo hídrico por prompt',
          ],
        },
        acesso: {
          title: 'Acesso e distribuição',
          chips: ['Gratuidade', 'Funcionalidade', 'Planos'],
        },
        recursos: {
          title: 'Recursos e infraestrutura',
          chips: ['Energia limpa', 'Data centers', 'Reposição hídrica'],
        },
        dados: {
          title: 'Dados e propriedade intelectual',
          chips: [
            'Treinamento ético?',
            'Utiliza webscraping?',
            'Utiliza suas conversas no treinamento?',
          ],
        },
        resultados: {
          title: 'Resultados e desempenho',
          chips: ['Precisão', 'Alucinações', 'Mercado de trabalho'],
        },
        desenvolvimento: {
          title: 'Desenvolvimento e funcionamento',
          chips: ['Multimodalidade', 'Janela de contexto', 'Multi-agentes'],
        },
        ods: {
          title: 'ODS que se alinha',
          chips: ['ODS Ambientais', 'Infraestrutura', 'Parcerias (ONU)'],
        },
      },
      odsChipsMap: {
        'ODS Ambientais': 'ODS Ambientais',
        Infraestrutura: 'Infraestrutura',
        'Parcerias (ONU)': 'Parcerias (ONU)',
        'ODS Sociais': 'ODS Sociais',
        'ODS Tecnológicas': 'ODS Tecnológicas',
        'ODS Políticas': 'ODS Políticas',
      },
      kpiLegends: {
        'Usuários anuais': 'Usuários anuais',
        'Custo de operação e manutenção': 'Custo de operação e manutenção',
        'Dono da IA': 'Dono da IA',
      },
      metricTopics: {},
      chartTitles: {},
      chartLabels: {},
      qaQuestions: {},
      countries: {
        'Estados Unidos': 'Estados Unidos',
        China: 'China',
        França: 'França',
        Canadá: 'Canadá',
        Brasil: 'Brasil',
      },
      odsCatalog: {},
      ods7EducationTitle: 'ODS 7 — Educação',
      ods7EducationTag: 'EDUCAÇÃO',
    },
    comparar: {
      title: 'Comparação de modelos',
      intro:
        'Selecione dois modelos de inteligência artificial para comparar lado a lado o nível de transparência, os impactos ambientais, o uso de recursos, a política de dados, o desempenho e o alinhamento aos Objetivos de Desenvolvimento Sustentável (ODS).',
      selectFirstModel: 'Selecionar primeiro modelo',
      selectSecondModel: 'Selecionar segundo modelo',
      launchedOn: 'Lançado em',
      verdictTitle: 'Veredito:',
      sameModelLine1: (name) => `Você selecionou o mesmo modelo (${name}) nos dois lados.`,
      sameModelLine2: 'Escolha um segundo modelo diferente para comparar.',
      moreTransparent: (w, wD, wT, lD, lT) =>
        `${w} é mais transparente (${wD}/${wT} vs. ${lD}/${lT} métricas)`,
      transparencyTie: (d, t) => `Empate em transparência (${d}/${t} métricas declaradas)`,
      moreSustainable: (w) => `${w} é mais sustentável`,
      equivalentSustainability: 'Desempenho ambiental equivalente',
      higherAccuracy: (w, wA, lA) => `${w} tem maior precisão (${wA}% vs. ${lA}%)`,
      transparencyComparisonTitle: 'Comparação de transparência',
      declaredMetricsPct: (d, t, pct) => `${d}/${t} métricas declaradas (${pct}%)`,
      dataComparisonTitle: 'Comparação de dados',
      criterionCol: 'Critério',
      barComparisonAria: (title, left, right) =>
        `Comparativo de barras: ${title} (${left} vs ${right})`,
      target2030: 'Meta 2030',
      sdgCount: (count) => `${count} ODS`,
      sdgPrefix: 'ODS',
      areas: {
        ambiental: {
          title: 'Impacto ambiental e sustentabilidade',
          chips: ['Emissão de CO₂ por prompt', 'Consumo elétrico', 'Consumo hídrico'],
        },
        acesso: {
          title: 'Acesso e distribuição',
          chips: ['Gratuidade', 'Funcionalidade', 'Planos'],
        },
        recursos: {
          title: 'Recursos e infraestrutura',
          chips: ['Energia limpa', 'Data centers', 'Reposição hídrica'],
        },
        dados: {
          title: 'Dados e propriedade intelectual',
          chips: ['Treinamento ético?', 'Webscraping', 'Conversas no treino'],
        },
        resultados: {
          title: 'Resultados e desempenho',
          chips: ['Precisão', 'Alucinações', 'Mercado de trabalho'],
        },
        desenvolvimento: {
          title: 'Desenvolvimento e funcionamento',
          chips: ['Multimodalidade', 'Janela de contexto', 'Multi-agentes'],
        },
        ods: {
          title: 'ODS que se alinha',
          chips: ['ODS Sociais', 'ODS Ambientais', 'Parcerias (ONU)'],
        },
      },
    },
  },

  es: {
    meta: {
      documentTitle: 'Transparênc.IA — Portal de Transparencia sobre IA',
    },
    nav: {
      home: 'Inicio',
      modelos: 'Modelos',
      fontes: 'Fuentes',
      dados: 'Datos',
      sobre: 'Acerca de',
      compararModelo: 'Comparar modelo',
      selectLanguage: 'Seleccionar idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      mainNavLabel: 'Navegación principal',
      mobileNavLabel: 'Navegación móvil',
    },
    footer: {
      description:
        'Portal de transparencia de información sobre modelos de inteligencia artificial, enfocado en ofrecer datos precisos sobre estas tecnologías.',
      navLabel: 'Enlaces del pie de página',
      copyright: '© 2026, Todos los derechos reservados.',
    },
    starRating: {
      sectionLabel: 'Evaluación de experiencia',
      title: '¿Cómo fue tu experiencia con esta pantalla?',
      description:
        'La calificación es sobre la búsqueda y la navegación, no sobre las soluciones listadas. Después de elegir, puedes explicar el motivo si lo deseas.',
      radioGroupLabel: 'Calificación de 1 a 5 estrellas',
      starSingular: 'estrella',
      starPlural: 'estrellas',
      submitted: (rating) => `Evaluación registrada (${rating}/5). ¡Gracias!`,
      submitButton: 'Enviar evaluación',
    },
    home: {
      subtitleLine1:
        'Portal de transparencia de información sobre modelos de inteligencia artificial,',
      subtitleLine2: 'enfocado en ofrecer datos precisos sobre estas tecnologías.',
      heroLead:
        'En el portal podrás navegar entre los modelos de inteligencia artificial, analizar sus datos y compararlos.',
      ctaCompare: 'Comparar modelos',
      ctaAllModels: 'Ver todos los modelos',
      scrollToAreas: 'Desplazar a Grandes Áreas',
      grandesAreasLabel: 'Grandes áreas',
      grandesAreas: [
        {
          titulo: 'Impacto ambiental y sostenibilidad',
          imageAlt: 'Turbinas eólicas generando energía limpia en campo verde',
        },
        {
          titulo: 'Recursos e infraestructura',
          imageAlt: 'Rack de servidores moderno con iluminación azul en centro de datos',
        },
        {
          titulo: 'Resultados y desempeño',
          imageAlt: 'Gráficos y métricas de análisis de desempeño en pantalla de portátil',
        },
        {
          titulo: 'Impacto social y humano',
          imageAlt: 'Equipo diverso colaborando con tecnología digital en oficina moderna',
        },
        {
          titulo: 'Desarrollo y funcionamiento',
          imageAlt: 'Desarrollador programando código fuente en monitores oscuros',
        },
        {
          titulo: 'Acceso y distribución',
          imageAlt: 'Persona utilizando portátil para acceso digital conectado',
        },
        {
          titulo: 'Datos y propiedad intelectual',
          imageAlt: 'Biblioteca moderna organizada representando conocimiento estructurado',
        },
        {
          titulo: 'Privacidad y seguridad',
          imageAlt: 'Portátil mostrando icono de candado digital de seguridad y privacidad',
        },
      ],
      dadosGlobaisTitle: 'Datos globales',
      kpis: [
        { numero: 'R$ 195 mil M', legenda: 'Costo de operación y mantenimiento' },
        { numero: 'R$ 2,2 B', legenda: 'Costo de hardware e infraestructura' },
        { numero: 'R$ 550 M', legenda: 'Costo de entrenamiento' },
        { numero: 'R$ 1,4 B', legenda: 'Inversión privada global en IA' },
      ],
      donuts: [
        {
          titulo: 'Emisión de carbono',
          slices: ['Energía', 'Industria', 'Agropecuaria', 'Transporte'],
        },
        {
          titulo: 'Consumo de energía',
          slices: ['Industria', 'Residencial', 'Comercial', 'TI y otros'],
        },
        {
          titulo: 'Consumo de agua',
          slices: ['Agricultura', 'Industria', 'Uso urbano'],
        },
      ],
      ctaAllData: 'Ver todos los datos',
      fontesTitle: 'Fuentes',
      fontesPreview: [
        {
          titulo:
            'Stanford AI Index Report 2025: panorama global de inversiones, costos y transparencia en IA',
          imageAlt: 'Infraestructura de servidores y cables de red iluminados en azul índigo',
        },
        {
          titulo: 'IEA — Energy and AI: consumo eléctrico e hídrico de centros de datos hasta 2030',
          imageAlt:
            'Vista aérea de paneles solares flotantes sobre el agua para energía sostenible',
        },
        {
          titulo: 'Stanford CRFM — Foundation Model Transparency Index (FMTI)',
          imageAlt:
            'Documentos científicos, gráficos e informes de gobernanza sobre mesa de investigación',
        },
      ],
      ctaAllSources: 'Ver todas las fuentes',
      iniciativaTitle: 'La iniciativa',
      iniciativaImgAlt: 'Joven equipo de diseño e investigación colaborando con portátiles',
      iniciativaBody:
        'Transparênc.IA es un portal de acceso a información sobre inteligencias artificiales. La organización tiene como propósito ofrecer transparencia sobre datos relevantes de estas herramientas, para que los usuarios puedan evaluar críticamente las IA que utilizan. Mediante una investigación profunda, la iniciativa busca presentar la información de forma coherente y clara.',
      ctaAbout: 'Sobre la iniciativa',
      valoresTitle: 'Valores',
      valores: [
        { titulo: 'Transparencia', descricao: 'Datos claros sobre cómo funciona cada IA' },
        {
          titulo: 'Responsabilidad',
          descricao: 'Análisis crítico de impactos sociales y ambientales',
        },
        { titulo: 'Privacidad', descricao: 'Claridad sobre recolección y uso de datos personales' },
        { titulo: 'Equidad', descricao: 'Acceso democrático a la información sobre IA' },
        { titulo: 'Seguridad', descricao: 'Enfoque en prácticas confiables y auditables' },
        { titulo: 'Colaboración', descricao: 'Investigación abierta con comunidad y academia' },
      ],
      origemDadosTitle: 'De dónde provienen los datos',
      origemDadosBody:
        'Como uno de los principales objetivos de la iniciativa es ofrecer datos claros y totalmente transparentes, la información del sitio proviene de investigaciones rigurosas y confiables: portales especializados en tecnología, artículos científicos y reportes publicados por las propias empresas de IA.',
      origemDadosImgAlt: 'Visualización de grafo de red con líneas y nodos luminosos en azul índigo',
      curadoriaTitle: 'Curaduría',
      curadoria: [
        {
          titulo: 'Origen',
          descricao: 'Artículos científicos, informes oficiales y bases públicas',
        },
        {
          titulo: 'Actualidad',
          descricao: 'Priorización de datos recientes e histórico anual',
        },
        {
          titulo: 'Relevancia',
          descricao: 'Métricas de impacto ambiental, social y gobernanza',
        },
        {
          titulo: 'Verificación',
          descricao: 'Verificación cruzada y señalización de datos omitidos',
        },
      ],
    },
    sobre: {
      title: 'Sobre la iniciativa',
      intro:
        'Transparênc.IA es un portal de acceso a información sobre inteligencias artificiales. La organización tiene como propósito ofrecer transparencia sobre datos relevantes de estas herramientas, para que los usuarios puedan evaluar críticamente las IA que utilizan. Mediante una investigación profunda, la iniciativa busca presentar la información de forma coherente y clara.',
      valoresTitle: 'Nuestros valores',
      historiaTitle: 'Historia',
      historiaP1:
        'El proyecto nació de la intención de brindar una fuente confiable de información sobre inteligencias artificiales. El grupo fundador está formado por estudiantes de diseño, y en sus trabajos y estudios el tema de la IA se debatía constantemente: ¿realmente es buena idea aliarse con esta herramienta?',
      historiaP2:
        'Mediante investigaciones sobre las distintas áreas del Diseño, se observó que la integración de la IA ya era inevitable. Los programas incorporan cada vez más funciones generativas, los buscadores usan IA para sus respuestas y la herramienta pasó a apoyar tanto a diseñadores como a muchas otras profesiones. Con actividades cada vez más ligadas a la IA, también crecieron las dudas sobre sus impactos.',
      historiaImg1Alt:
        'Estudiantes y diseñadores colaborando alrededor de portátiles en un estudio moderno',
      historiaImg2Alt:
        'Investigadores y profesionales analizando gráficos y datos en equipo',
      historiaP3:
        'Así surgió Transparênc.IA como una solución para responder las dudas frecuentes sobre la IA. Como portal de transparencia, su objetivo es reunir la mayor cantidad de datos sobre cada modelo, desde sus fuentes y conjuntos de datos hasta sus impactos sociales y ambientales. Buscando siempre claridad, los datos disponibles se publican y los no divulgados se marcan como tales, ayudando a empresas, profesionales e individuos a tomar decisiones informadas.',
      impactoTitle: 'Nuestro impacto',
      impactoKpis: [
        { numero: '24+', legenda: 'Modelos analizados' },
        { numero: '85+', legenda: 'Fuentes verificadas' },
        { numero: '420+', legenda: 'Datos publicados' },
        { numero: '12 mil', legenda: 'Personas alcanzadas' },
        { numero: '1', legenda: 'Socio institucional' },
        { numero: '14', legenda: 'Países mapeados' },
      ],
      parceirosTitle: 'Socios',
      utfprAlt: 'Logotipo oficial de la Universidad Tecnológica Federal de Paraná (UTFPR)',
    },
    modelos: {
      title: 'Modelos',
      intro:
        'El sitio contiene una base de modelos de IA donde es posible consultar su información. Explora los modelos y descubre los datos que necesitas sobre cada inteligencia artificial.',
      searchPlaceholder: 'Buscar por modelo',
      filtersLabel: 'Filtros:',
      sectorPlaceholder: 'Sector',
      sortPlaceholder: 'Ordenar por',
      allSectors: 'Todos los sectores',
      sortOptions: {
        recent: 'Más recientes',
        transparent: 'Más transparentes',
        alpha: 'Orden alfabético',
      },
      gridViewLabel: 'Vista en cuadrícula',
      listViewLabel: 'Vista en lista',
      recentTitle: 'Recientes',
      allTitle: 'Todos',
      launchedOn: 'Lanzado el',
      sectors: {
        Geral: 'General',
        Saúde: 'Salud',
        Educação: 'Educación',
        Justiça: 'Justicia',
        Finanças: 'Finanzas',
      },
      transparency: {
        'Muito transparente': 'Muy transparente',
        Transparente: 'Transparente',
        'Transparência média': 'Transparencia media',
        'Pouco transparente': 'Poco transparente',
      },
      transparencyBanner: {
        'Muito transparente': '¡Muy transparente!',
        Transparente: 'Transparente',
        'Transparência média': 'Transparencia media',
        'Pouco transparente': 'Poco transparente',
      },
    },
    fontes: {
      title: 'Fuentes de investigación',
      intro:
        'En Transparênc.IA tienes acceso a fuentes de datos sobre diversos temas relacionados con la inteligencia artificial. Con artículos científicos y portales especializados, podrás encontrar información precisa sobre cada herramienta.',
      searchPlaceholder: 'Buscar por fuente',
      filtersLabel: 'Filtros:',
      themePlaceholder: 'Tema',
      typeOrderPlaceholder: 'Tipo / Orden',
      allThemes: 'Todos los temas',
      orderOptions: {
        recent: 'Más recientes',
        reports: 'Informes',
        articles: 'Artículos',
        portals: 'Portales',
        alpha: 'Orden alfabético',
      },
      recentTitle: 'Recientes',
      allTitle: 'Todos',
      publishedOn: 'Publicado el',
      themes: {
        Transparência: 'Transparencia',
        Sustentabilidade: 'Sostenibilidad',
        Governança: 'Gobernanza',
        Dados: 'Datos',
        Educação: 'Educación',
      },
      typeBadges: {
        Relatório: 'Informe oficial',
        Artigo: 'Artículo científico',
        Portal: 'Portal técnico',
      },
    },
    dados: {
      title: 'Datos globales',
      intro:
        'Los datos sobre inteligencia artificial en el sitio corresponden a cifras de todo el mundo. Con fuentes recientes de distintos países, Transparênc.IA reúne información en un contexto global, priorizando la actualización y el registro histórico para evaluar críticamente los impactos de estas tecnologías.',
      kpis: [
        { numero: 'R$ 195 mil M', legenda: 'Costo de operación y mantenimiento' },
        { numero: 'R$ 2,2 B', legenda: 'Costo de hardware e infraestructura' },
        { numero: 'R$ 550 M', legenda: 'Costo de entrenamiento' },
        { numero: 'R$ 1,4 B', legenda: 'Inversión privada global en IA' },
        { numero: '460 TWh', legenda: 'Consumo eléctrico anual de centros de datos' },
        { numero: '1,5%', legenda: 'Cuota de electricidad global (IEA)' },
      ],
      totalInvestmentsTitle: 'Inversiones totales',
      investmentChartAria: 'Gráfico de evolución de inversiones totales en IA (2019–2026)',
      investmentSeries: {
        infra: 'Infraestructura y chips',
        privado: 'Inversión privada',
        generativa: 'IA generativa',
      },
      formatBillionsTooltip: (val) => `R$ ${String(val)} mil M`,
      formatBillionsAxis: (val) =>
        val === 0
          ? '0'
          : val >= 1000
            ? `${(val / 1000).toFixed(1).replace('.', ',')} B`
            : `${val} mil M`,
      investmentTitle: 'Inversión',
      investmentP1:
        'La inversión para construir una inteligencia artificial se divide en varias etapas. La mayor parte de los costos corresponde a la investigación, pruebas de arquitectura y entrenamientos preliminares; una fracción menor se destina al entrenamiento final de lanzamiento.',
      investmentP2:
        'Para financiar estos proyectos, las empresas se alían con inversores y accionistas. Sin embargo, invertir en modelos más avanzados no siempre garantiza retorno financiero inmediato.',
      ctaAllModels: 'Ver todos los modelos',
      waterConsumptionTitle: 'Consumo hídrico de los mayores modelos',
      waterConsumptionIntro:
        'Para operar sus centros de datos y conjuntos de entrenamiento, las empresas de IA requieren un alto consumo de agua. Los gráficos siguientes ilustran indicadores globales y de modelos líderes como ChatGPT y Gemini.',
      largestModelsTitle: 'Consumo de los mayores modelos',
      largestModelsP1:
        'Los datos de los mayores modelos de IA evidencian un alto uso de recursos. En términos hídricos, una conversación simple de 20 a 50 preguntas equivale aproximadamente a una botella de agua de 500 ml.',
      largestModelsP2:
        'A escala global de usuarios, la huella hídrica y energética es considerable: una consulta consume alrededor de 0,05 Wh, y el uso diario mundial equivale a abastecer millones de hogares. Con modelos cada vez más complejos, se proyecta que la demanda siga creciendo.',
      spendingChartTitle: 'Gasto estimado (en reales) de las soluciones con más usuarios',
      spendingChartAria:
        'Gráfico de barras de gasto estimado de las soluciones con más usuarios',
      formatSpendingTooltip: (name, val) => `${name}: <b>R$ ${val} mil M/año</b>`,
      formatSpendingBarLabel: (val) => `${val}B`,
      formatSpendingAxis: (val) => (val === 0 ? '0' : `${val}B`),
      heatmapTitle: 'Mapa de calor',
      heatmapIntro:
        'El Mapa de Calor muestra la concentración y el consumo energético de los principales centros de datos de IA en el mundo, permitiendo identificar las regiones con mayor huella ecológica.',
      regions: {
        all: 'Todos los centros de datos',
        na: 'América del Norte',
        eu: 'Europa',
        apac: 'Asia-Pacífico',
        latam: 'América Latina',
      },
      heatmap: {
        ariaLabel: (region) => `Mapa de calor interactivo de centros de datos (${region})`,
        zoomIn: 'Acercar mapa',
        zoomOut: 'Alejar mapa',
        resetZoom: 'Restablecer vista del mapa',
        highConc: 'Alta concentración',
        medConc: 'Concentración media',
        lowConc: 'Baja concentración',
        hint: 'Arrastra para mover · Usa + / − para zoom · Pasa el cursor sobre los puntos',
        estCapacity: 'Capacidad est.:',
        mainPlayers: 'Actores principales:',
        seriesHeat: 'Calor',
        seriesHubs: 'Polos de Centros de Datos',
      },
      globalInvestmentsTitle: 'Inversiones globales (en reales/año)',
      globalInvestmentsIntro:
        'Las empresas de IA realizan fuertes inversiones en sus tecnologías. A través de este comparativo es posible contrastar la inversión en inteligencia artificial frente a otros grandes sectores globales.',
      globalInvestmentsBars: [
        { value: '11,5 B', label: 'Energía limpia' },
        { value: '8,2 B', label: 'Salud pública' },
        { value: '6,6 B', label: 'Const. civil' },
        { value: '5,5 B', label: 'Educación' },
        { value: '4,1 B', label: 'Automóviles' },
        { value: '2,8 B', label: 'Telecom' },
        { value: '2,2 B', label: 'Infra. de IA' },
        { value: '1,4 B', label: 'IA (privada)' },
        { value: '490 mil M', label: 'Criptoactivos' },
      ],
    },
    modeloAberto: {
      launchDate: 'Fecha de lanzamiento:',
      countryOfOrigin: 'País de origen:',
      flagAlt: (country) => `Bandera de ${country}`,
      compareThisModel: 'Comparar este modelo',
      thisModelIs: 'Este modelo es: ',
      metricsOf: (dec, tot) => `${dec} de ${tot} métricas declaradas`,
      metricsCount: (dec, tot) => `${dec}/${tot} métricas`,
      criteriaFootnote:
        'Un criterio se considera declarado solo si existen datos del año anterior al actual',
      colCriterion: 'Criterio',
      colDeclared: '¿Declarado?',
      colYears: 'Año de las declaraciones',
      showLess: 'Ver menos',
      showMore: (rem) => `Ver más (${rem} métricas)`,
      viewDataSectionTitle: 'Ver datos del modelo enfocados en:',
      notDeclared: 'No declarado',
      dataNotDeclared: 'Dato no declarado',
      barChartAria: (title) => `Gráfico de barras: ${title}`,
      donutChartAria: (title) => `Gráfico circular: ${title}`,
      yes: 'Sí',
      no: 'No',
      partial: 'Parcial',
      partialMmlu: 'Parcial (MMLU)',
      hallucinationNotDeclared: 'Alucinación no declarada',
      areas: {
        ambiental: {
          title: 'Impacto ambiental y sostenibilidad',
          chips: [
            'Emisión de CO2 por prompt',
            'Consumo eléctrico por prompt',
            'Consumo hídrico por prompt',
          ],
        },
        acesso: {
          title: 'Acceso y distribución',
          chips: ['Gratuidad', 'Funcionalidad', 'Planes'],
        },
        recursos: {
          title: 'Recursos e infraestructura',
          chips: ['Energía limpia', 'Centros de datos', 'Reposición hídrica'],
        },
        dados: {
          title: 'Datos y propiedad intelectual',
          chips: [
            '¿Entrenamiento ético?',
            '¿Usa webscraping?',
            '¿Usa tus conversaciones para entrenar?',
          ],
        },
        resultados: {
          title: 'Resultados y desempeño',
          chips: ['Precisión', 'Alucinaciones', 'Mercado laboral'],
        },
        desenvolvimento: {
          title: 'Desarrollo y funcionamiento',
          chips: ['Multimodalidad', 'Ventana de contexto', 'Multiagentes'],
        },
        ods: {
          title: 'ODS con los que se alinea',
          chips: ['ODS Ambientales', 'Infraestructura', 'Alianzas (ONU)'],
        },
      },
      odsChipsMap: {
        'ODS Ambientais': 'ODS Ambientales',
        Infraestrutura: 'Infraestructura',
        'Parcerias (ONU)': 'Alianzas (ONU)',
        'ODS Sociais': 'ODS Sociales',
        'ODS Tecnológicas': 'ODS Tecnológicos',
        'ODS Políticas': 'ODS Políticos',
      },
      kpiLegends: {
        'Usuários anuais': 'Usuarios anuales',
        'Custo de operação e manutenção': 'Costo de operación y mantenimiento',
        'Dono da IA': 'Propietario de la IA',
      },
      metricTopics: {
        'Emissão de CO₂ por prompt': 'Emisión de CO₂ por prompt',
        'Consumo elétrico por prompt': 'Consumo eléctrico por prompt',
        'Consumo hídrico por prompt': 'Consumo hídrico por prompt',
        'Média dos poluentes e gastos': 'Promedio de contaminantes y consumo',
        'Reposição de água doce (2025)': 'Reposición de agua dulce (2025)',
        'Consumo de energia dos data centers vs. setor':
          'Consumo energético de centros de datos vs. sector',
        'Crescimento de demanda elétrica e emissões':
          'Crecimiento de demanda eléctrica y emisiones',
        'Reposição de água doce vs. meta 2030': 'Reposición de agua dulce vs. meta 2030',
        'Emissões com energia limpa': 'Emisiones con energía limpia',
        'Taxa de acerto por complexidade do tema': 'Tasa de acierto según complejidad del tema',
        'Uso no mercado de trabalho': 'Uso en el mercado laboral',
        'Precisão ao responder questões': 'Precisión al responder preguntas',
        'Precisão geral do modelo': 'Precisión general del modelo',
        'Gratuito?': '¿Gratuito?',
        'Funciona via navegador e aplicativo?': '¿Funciona en navegador y aplicación?',
        'Tem plano pago?': '¿Tiene plan de pago?',
        'Há possibilidade de integração?': '¿Permite integración?',
        'Funciona localmente sem internet?': '¿Funciona localmente sin internet?',
        'Armazena dados corporativos no Brasil?': '¿Almacena datos corporativos en Brasil?',
        'Usa dados públicos e licenciados no treino?':
          '¿Usa datos públicos y licenciados en el entrenamiento?',
        'Utiliza busca na web em tempo real?': '¿Utiliza búsqueda web en tiempo real?',
        'Conversas gratuitas treinam o modelo?':
          '¿Las conversaciones gratuitas entrenan al modelo?',
        'Requer atribuição à ferramenta?': '¿Requiere atribución a la herramienta?',
        'Permite desativar histórico de treino?': '¿Permite desactivar el historial de entrenamiento?',
        'Uso de arquivos via integração no treinamento':
          'Uso de archivos vía integración en entrenamiento',
        'Processa texto, áudio, imagem e vídeo?': '¿Procesa texto, audio, imagen y video?',
        'Possui janela de contexto estendida?': '¿Cuenta con ventana de contexto extendida?',
        'Coordena múltiplos agentes?': '¿Coordina múltiples agentes?',
        'Integra-se a ferramentas de produtividade?': '¿Se integra con herramientas de productividad?',
        'Exige revisão humana?': '¿Requiere revisión humana?',
        'Divulga código-fonte ou pesos do modelo?': '¿Publica código fuente o pesos del modelo?',
        'Alinhamento aos ODS da ONU': 'Alineación con los ODS de la ONU',
      },
      chartTitles: {
        'Emissão de CO2 por prompt (gramas)': 'Emisión de CO2 por prompt (gramos)',
        'Consumo elétrico por prompt (Watt hora)': 'Consumo eléctrico por prompt (Vatios-hora)',
        'Consumo hídrico por prompt (mililitros)': 'Consumo hídrico por prompt (mililitros)',
        'Média dos poluentes e gastos de todos os anos':
          'Promedio de contaminantes y consumo histórico',
        'Reposição de água doce (2025)': 'Reposición de agua dulce (2025)',
        'Consumo de energia dos data centers vs. setor':
          'Consumo energético de centros de datos vs. sector',
        'Crescimento de demanda elétrica e emissões (%)':
          'Crecimiento de demanda eléctrica y emisiones (%)',
        'Reposição de água doce vs. meta 2030 (%)': 'Reposición de agua dulce vs. meta 2030 (%)',
        'Emissões com energia limpa': 'Emisiones con energía limpia',
        'Taxa de acerto por complexidade do tema (%)':
          'Tasa de acierto según complejidad del tema (%)',
        'Uso no mercado de trabalho — Jul/2026 (%)': 'Uso en el mercado laboral — Jul/2026 (%)',
        'Precisão ao responder questões': 'Precisión al responder preguntas',
        'Precisão geral do modelo': 'Precisión general del modelo',
      },
      chartLabels: {
        Poluentes: 'Contaminantes',
        Energia: 'Energía',
        Água: 'Agua',
        'Água reposta (29 bi L)': 'Agua repuesta (29 mil M L)',
        'Água reposta': 'Agua repuesta',
        'Não reposta': 'No repuesta',
        'Economia frente ao setor': 'Ahorro frente al sector',
        'Últ. ano (energia)': 'Últ. año (energía)',
        'Emissões (2019+)': 'Emisiones (2019+)',
        'Energia (2019+)': 'Energía (2019+)',
        '2025 (29 bi L)': '2025 (29 mil M L)',
        'Meta 2030': 'Meta 2030',
        'Emissões limpas': 'Emisiones limpias',
        'Emissões normais': 'Emisiones estándar',
        'Simples / CDC': 'Simple / CDC',
        'Prevenção (saúde)': 'Prevención (salud)',
        'Dir. técnicas (saúde)': 'Guías téc. (salud)',
        'Uso diário': 'Uso diario',
        '~20% das tarefas': '~20% de tareas',
        'Uso massivo (>75%)': 'Uso masivo (>75%)',
        Acerto: 'Acierto',
        'Erro / imprecisão': 'Error / imprecisión',
        'Consumo ': 'Consumo ',
      },
      qaQuestions: {
        'Gratuito?': '¿Gratuito?',
        'Funciona via navegador e aplicativo?': '¿Funciona en navegador y aplicación?',
        'Tem plano pago?': '¿Tiene plan de pago?',
        'Há possibilidade de integração?': '¿Permite integración?',
        'Funciona localmente sem internet?': '¿Funciona localmente sin internet?',
        'Armazena dados corporativos no Brasil?': '¿Almacena datos corporativos en Brasil?',
        'Usa dados públicos e licenciados no treino?':
          '¿Usa datos públicos y licenciados en el entrenamiento?',
        'Utiliza busca na web em tempo real?': '¿Utiliza búsqueda web en tiempo real?',
        'Conversas gratuitas treinam o modelo?':
          '¿Las conversaciones gratuitas entrenan al modelo?',
        'Requer atribuição à ferramenta?': '¿Requiere atribución a la herramienta?',
        'Permite desativar histórico de treino?': '¿Permite desactivar el historial de entrenamiento?',
        'Em caso de integração, utiliza seus arquivos para treinamento?':
          'En caso de integración, ¿usa tus archivos para entrenamiento?',
        'Processa texto, áudio, imagem e vídeo?': '¿Procesa texto, audio, imagen y video?',
        'Possui janela de contexto estendida?': '¿Cuenta con ventana de contexto extendida?',
        'Coordena múltiplos agentes?': '¿Coordina múltiples agentes?',
        'Integra-se a ferramentas de produtividade?': '¿Se integra con herramientas de productividad?',
        'Exige revisão humana?': '¿Requiere revisión humana?',
        'Divulga código-fonte ou pesos do modelo?': '¿Publica código fuente o pesos del modelo?',
      },
      countries: {
        'Estados Unidos': 'Estados Unidos',
        China: 'China',
        França: 'Francia',
        Canadá: 'Canadá',
        Brasil: 'Brasil',
      },
      odsCatalog: {
        '3': { tag: 'SALUD', title: 'ODS 3 — Salud y Bienestar' },
        '4': { tag: 'EDUCACIÓN', title: 'ODS 4 — Educación de Calidad' },
        '6': { tag: 'AGUA LIMPIA', title: 'ODS 6 — Agua Limpia y Saneamiento' },
        '7': { tag: 'ENERGÍA LIMPIA', title: 'ODS 7 — Energía Asequible y No Contaminante' },
        '8': { tag: 'TRABAJO', title: 'ODS 8 — Trabajo Decente y Crecimiento Económico' },
        '9': { tag: 'INNOVACIÓN', title: 'ODS 9 — Industria, Innovación e Infraestructura' },
        '10': { tag: 'IGUALDAD', title: 'ODS 10 — Reducción de las Desigualdades' },
        '12': { tag: 'CONSUMO', title: 'ODS 12 — Producción y Consumo Responsables' },
        '13': { tag: 'ACCIÓN CLIMA', title: 'ODS 13 — Acción por el Clima' },
        '16': { tag: 'JUSTICIA', title: 'ODS 16 — Paz, Justicia e Instituciones Sólidas' },
        '17': { tag: 'ALIANZAS', title: 'ODS 17 — Alianzas para Lograr los Objetivos' },
      },
      ods7EducationTitle: 'ODS 7 — Educación',
      ods7EducationTag: 'EDUCACIÓN',
    },
    comparar: {
      title: 'Comparación de modelos',
      intro:
        'Selecciona dos modelos de inteligencia artificial para comparar lado a lado su nivel de transparencia, impactos ambientales, uso de recursos, política de datos, desempeño y alineación con los Objetivos de Desarrollo Sostenible (ODS).',
      selectFirstModel: 'Seleccionar primer modelo',
      selectSecondModel: 'Seleccionar segundo modelo',
      launchedOn: 'Lanzado el',
      verdictTitle: 'Veredicto:',
      sameModelLine1: (name) => `Seleccionaste el mismo modelo (${name}) en ambos lados.`,
      sameModelLine2: 'Elige un segundo modelo diferente para comparar.',
      moreTransparent: (w, wD, wT, lD, lT) =>
        `${w} es más transparente (${wD}/${wT} vs. ${lD}/${lT} métricas)`,
      transparencyTie: (d, t) => `Empate en transparencia (${d}/${t} métricas declaradas)`,
      moreSustainable: (w) => `${w} es más sostenible`,
      equivalentSustainability: 'Desempeño ambiental equivalente',
      higherAccuracy: (w, wA, lA) => `${w} tiene mayor precisión (${wA}% vs. ${lA}%)`,
      transparencyComparisonTitle: 'Comparación de transparencia',
      declaredMetricsPct: (d, t, pct) => `${d}/${t} métricas declaradas (${pct}%)`,
      dataComparisonTitle: 'Comparación de datos',
      criterionCol: 'Criterio',
      barComparisonAria: (title, left, right) =>
        `Comparativa de barras: ${title} (${left} vs ${right})`,
      target2030: 'Meta 2030',
      sdgCount: (count) => `${count} ODS`,
      sdgPrefix: 'ODS',
      areas: {
        ambiental: {
          title: 'Impacto ambiental y sostenibilidad',
          chips: ['Emisión de CO₂ por prompt', 'Consumo eléctrico', 'Consumo hídrico'],
        },
        acesso: {
          title: 'Acceso y distribución',
          chips: ['Gratuidad', 'Funcionalidad', 'Planes'],
        },
        recursos: {
          title: 'Recursos e infraestructura',
          chips: ['Energía limpia', 'Centros de datos', 'Reposición hídrica'],
        },
        dados: {
          title: 'Datos y propiedad intelectual',
          chips: ['¿Entrenamiento ético?', 'Webscraping', 'Conversaciones en entreno'],
        },
        resultados: {
          title: 'Resultados y desempeño',
          chips: ['Precisión', 'Alucinaciones', 'Mercado laboral'],
        },
        desenvolvimento: {
          title: 'Desarrollo y funcionamiento',
          chips: ['Multimodalidad', 'Ventana de contexto', 'Multiagentes'],
        },
        ods: {
          title: 'ODS con los que se alinea',
          chips: ['ODS Sociales', 'ODS Ambientales', 'Alianzas (ONU)'],
        },
      },
    },
  },

  en: {
    meta: {
      documentTitle: 'Transparênc.IA — AI Transparency Portal',
    },
    nav: {
      home: 'Home',
      modelos: 'Models',
      fontes: 'Sources',
      dados: 'Data',
      sobre: 'About',
      compararModelo: 'Compare model',
      selectLanguage: 'Select language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
    },
    footer: {
      description:
        'An information transparency portal on artificial intelligence models, focused on providing accurate data about these technologies.',
      navLabel: 'Footer links',
      copyright: '© 2026, All rights reserved.',
    },
    starRating: {
      sectionLabel: 'Experience rating',
      title: 'How was your experience with this page?',
      description:
        'This rating is about search and navigation, not the listed solutions. After choosing, you may explain why if you wish.',
      radioGroupLabel: 'Rating from 1 to 5 stars',
      starSingular: 'star',
      starPlural: 'stars',
      submitted: (rating) => `Rating submitted (${rating}/5). Thank you!`,
      submitButton: 'Submit rating',
    },
    home: {
      subtitleLine1:
        'An information transparency portal on artificial intelligence models,',
      subtitleLine2: 'focused on delivering accurate data about these technologies.',
      heroLead:
        'Explore artificial intelligence models, inspect their transparency data, and compare them side by side.',
      ctaCompare: 'Compare models',
      ctaAllModels: 'View all models',
      scrollToAreas: 'Scroll to Key Areas',
      grandesAreasLabel: 'Key areas',
      grandesAreas: [
        {
          titulo: 'Environmental impact & sustainability',
          imageAlt: 'Wind turbines generating clean energy across a green field',
        },
        {
          titulo: 'Resources & infrastructure',
          imageAlt: 'Modern server rack with blue lighting in a data center',
        },
        {
          titulo: 'Results & performance',
          imageAlt: 'Performance analytics charts and metrics on a laptop screen',
        },
        {
          titulo: 'Social & human impact',
          imageAlt: 'Diverse team collaborating with digital technology in a modern office',
        },
        {
          titulo: 'Development & operation',
          imageAlt: 'Developer writing source code on dark monitors',
        },
        {
          titulo: 'Access & distribution',
          imageAlt: 'Person using a laptop for connected digital access',
        },
        {
          titulo: 'Data & intellectual property',
          imageAlt: 'Modern organized library representing structured knowledge and archives',
        },
        {
          titulo: 'Privacy & security',
          imageAlt: 'Laptop displaying a digital security padlock icon',
        },
      ],
      dadosGlobaisTitle: 'Global data',
      kpis: [
        { numero: 'R$ 195B', legenda: 'Operation & maintenance cost' },
        { numero: 'R$ 2.2T', legenda: 'Hardware & infrastructure cost' },
        { numero: 'R$ 550M', legenda: 'Training cost' },
        { numero: 'R$ 1.4T', legenda: 'Global private AI investment' },
      ],
      donuts: [
        {
          titulo: 'Carbon emissions',
          slices: ['Energy', 'Industry', 'Agriculture', 'Transport'],
        },
        {
          titulo: 'Energy consumption',
          slices: ['Industry', 'Residential', 'Commercial', 'IT & others'],
        },
        {
          titulo: 'Water consumption',
          slices: ['Agriculture', 'Industry', 'Urban use'],
        },
      ],
      ctaAllData: 'View all data',
      fontesTitle: 'Sources',
      fontesPreview: [
        {
          titulo:
            'Stanford AI Index Report 2025: global overview of AI investments, costs, and transparency',
          imageAlt: 'Server infrastructure and network cables lit in indigo blue',
        },
        {
          titulo: 'IEA — Energy and AI: data center electricity and water demand through 2030',
          imageAlt: 'Aerial view of floating solar panels on water for sustainable energy',
        },
        {
          titulo: 'Stanford CRFM — Foundation Model Transparency Index (FMTI)',
          imageAlt: 'Scientific papers, charts, and governance reports on a research desk',
        },
      ],
      ctaAllSources: 'View all sources',
      iniciativaTitle: 'The initiative',
      iniciativaImgAlt: 'Young design and research team collaborating with laptops and documents',
      iniciativaBody:
        'Transparênc.IA is an open portal providing information about artificial intelligence systems. Our mission is to bring transparency to key data behind these tools so users can critically evaluate the AI systems they rely on. Through thorough research, we present complex findings clearly and coherently.',
      ctaAbout: 'About the initiative',
      valoresTitle: 'Values',
      valores: [
        { titulo: 'Transparency', descricao: 'Clear data on how each AI model operates' },
        {
          titulo: 'Accountability',
          descricao: 'Critical analysis of social and environmental impacts',
        },
        { titulo: 'Privacy', descricao: 'Clarity on personal data collection and usage' },
        { titulo: 'Equity', descricao: 'Democratic access to information about AI' },
        { titulo: 'Safety', descricao: 'Focus on trustworthy and auditable practices' },
        { titulo: 'Collaboration', descricao: 'Open research with community and academia' },
      ],
      origemDadosTitle: 'Where the data comes from',
      origemDadosBody:
        'Because one of our core goals is to deliver clear and fully transparent metrics, all information on the portal comes from rigorous, reputable research — including technology research portals, peer-reviewed scientific papers, and official disclosures from AI companies.',
      origemDadosImgAlt: 'Network graph visualization with glowing indigo lines and nodes',
      curadoriaTitle: 'Curation',
      curadoria: [
        {
          titulo: 'Origin',
          descricao: 'Scientific papers, official reports, and public datasets',
        },
        {
          titulo: 'Recency',
          descricao: 'Priority for recent figures and annual historical records',
        },
        {
          titulo: 'Relevance',
          descricao: 'Environmental, social, and governance impact metrics',
        },
        {
          titulo: 'Verification',
          descricao: 'Cross-checking and flagging undisclosed information',
        },
      ],
    },
    sobre: {
      title: 'About the initiative',
      intro:
        'Transparênc.IA is an open portal providing information about artificial intelligence systems. Our mission is to bring transparency to key data behind these tools so users can critically evaluate the AI systems they rely on. Through thorough research, we present complex findings clearly and coherently.',
      valoresTitle: 'Our values',
      historiaTitle: 'Story',
      historiaP1:
        'The project began with the goal of creating a reliable source of information about artificial intelligence. Its founding group consists of design students who frequently debated AI in their studies and projects: is partnering with these tools truly a good idea?',
      historiaP2:
        'Through research across multiple fields of Design, it became clear that AI integration was already unavoidable. Software increasingly includes generative features, search portals rely on AI, and these tools now assist designers and many other professions. As daily work became more intertwined with AI, uncertainty around its real-world impacts grew as well.',
      historiaImg1Alt: 'Students and designers collaborating around laptops in a modern studio',
      historiaImg2Alt: 'Researchers and professionals analyzing charts and data around a table',
      historiaP3:
        'Transparênc.IA emerged as an answer to recurring questions about AI. As a transparency portal, it gathers as much evidence as possible — from training sources and datasets to social and environmental footprints. Striving for clarity, verified facts are published openly and undisclosed metrics are explicitly marked as such, empowering organizations, professionals, and everyday users.',
      impactoTitle: 'Our impact',
      impactoKpis: [
        { numero: '24+', legenda: 'Models analyzed' },
        { numero: '85+', legenda: 'Verified sources' },
        { numero: '420+', legenda: 'Published metrics' },
        { numero: '12k', legenda: 'People reached' },
        { numero: '1', legenda: 'Institutional partner' },
        { numero: '14', legenda: 'Countries mapped' },
      ],
      parceirosTitle: 'Partners',
      utfprAlt: 'Official logo of Federal University of Technology – Paraná (UTFPR)',
    },
    modelos: {
      title: 'Models',
      intro:
        'Explore our database of AI models to inspect detailed disclosures, sustainability indicators, and governance practices for each system.',
      searchPlaceholder: 'Search for a model',
      filtersLabel: 'Filters:',
      sectorPlaceholder: 'Sector',
      sortPlaceholder: 'Sort by',
      allSectors: 'All sectors',
      sortOptions: {
        recent: 'Most recent',
        transparent: 'Most transparent',
        alpha: 'Alphabetical',
      },
      gridViewLabel: 'Grid view',
      listViewLabel: 'List view',
      recentTitle: 'Recent',
      allTitle: 'All',
      launchedOn: 'Launched on',
      sectors: {
        Geral: 'General',
        Saúde: 'Healthcare',
        Educação: 'Education',
        Justiça: 'Justice',
        Finanças: 'Finance',
      },
      transparency: {
        'Muito transparente': 'Very transparent',
        Transparente: 'Transparent',
        'Transparência média': 'Medium transparency',
        'Pouco transparente': 'Low transparency',
      },
      transparencyBanner: {
        'Muito transparente': 'Very transparent!',
        Transparente: 'Transparent',
        'Transparência média': 'Medium transparency',
        'Pouco transparente': 'Low transparency',
      },
    },
    fontes: {
      title: 'Research sources',
      intro:
        'At Transparênc.IA you can access verified sources covering key aspects of artificial intelligence — from scientific papers and institutional reports to technical portals.',
      searchPlaceholder: 'Search for a source',
      filtersLabel: 'Filters:',
      themePlaceholder: 'Topic',
      typeOrderPlaceholder: 'Type / Sort',
      allThemes: 'All topics',
      orderOptions: {
        recent: 'Most recent',
        reports: 'Reports',
        articles: 'Articles',
        portals: 'Portals',
        alpha: 'Alphabetical',
      },
      recentTitle: 'Recent',
      allTitle: 'All',
      publishedOn: 'Published on',
      themes: {
        Transparência: 'Transparency',
        Sustentabilidade: 'Sustainability',
        Governança: 'Governance',
        Dados: 'Data',
        Educação: 'Education',
      },
      typeBadges: {
        Relatório: 'Official report',
        Artigo: 'Scientific paper',
        Portal: 'Technical portal',
      },
    },
    dados: {
      title: 'Global data',
      intro:
        'Our AI metrics reflect worldwide figures gathered from recent international sources. Transparênc.IA brings together global indicators and historical records so you can critically assess the footprint and scale of these technologies.',
      kpis: [
        { numero: 'R$ 195B', legenda: 'Operation & maintenance cost' },
        { numero: 'R$ 2.2T', legenda: 'Hardware & infrastructure cost' },
        { numero: 'R$ 550M', legenda: 'Training cost' },
        { numero: 'R$ 1.4T', legenda: 'Global private AI investment' },
        { numero: '460 TWh', legenda: 'Annual data center electricity use' },
        { numero: '1.5%', legenda: 'Share of global electricity (IEA)' },
      ],
      totalInvestmentsTitle: 'Total investments',
      investmentChartAria: 'Line chart of total AI investments evolution (2019–2026)',
      investmentSeries: {
        infra: 'Infrastructure & chips',
        privado: 'Private investment',
        generativa: 'Generative AI',
      },
      formatBillionsTooltip: (val) => `R$ ${String(val)}B`,
      formatBillionsAxis: (val) =>
        val === 0 ? '0' : val >= 1000 ? `${(val / 1000).toFixed(1)}T` : `${val}B`,
      investmentTitle: 'Investment',
      investmentP1:
        'Building an artificial intelligence system requires investment across distinct phases. The largest share goes toward research, architecture testing, and preliminary training runs, while a smaller share covers the final release training.',
      investmentP2:
        'To fund this scale, AI companies partner with major investors and cloud providers. Even so, heavy spending on frontier models does not always guarantee an immediate financial return.',
      ctaAllModels: 'View all models',
      waterConsumptionTitle: 'Water footprint of leading models',
      waterConsumptionIntro:
        'Running large-scale data centers and training datasets requires substantial water consumption for cooling. The charts below contextualize global resource shares alongside top models such as ChatGPT and Gemini.',
      largestModelsTitle: 'Consumption of leading models',
      largestModelsP1:
        'Data from the largest AI systems highlights substantial resource demand. In water usage, a simple conversation of 20 to 50 prompts consumes roughly the equivalent of a 500 ml bottle of water.',
      largestModelsP2:
        'Multiplied across global users, this results in a significant water and energy footprint: a single prompt uses around 0.05 Wh, adding up globally to enough daily electricity to power millions of homes. As future models scale up, resource demand is projected to rise further.',
      spendingChartTitle: 'Estimated spending (BRL) of top AI solutions by users',
      spendingChartAria: 'Bar chart of estimated spending in BRL for top AI solutions',
      formatSpendingTooltip: (name, val) => `${name}: <b>R$ ${val}B/year</b>`,
      formatSpendingBarLabel: (val) => `${val}B`,
      formatSpendingAxis: (val) => (val === 0 ? '0' : `${val}B`),
      heatmapTitle: 'Heatmap',
      heatmapIntro:
        'The Heatmap illustrates the concentration and energy demand of major AI data center hubs worldwide, helping highlight where ecological footprints are highest.',
      regions: {
        all: 'All data centers',
        na: 'North America',
        eu: 'Europe',
        apac: 'Asia-Pacific',
        latam: 'Latin America',
      },
      heatmap: {
        ariaLabel: (region) => `Interactive AI data center heatmap (${region})`,
        zoomIn: 'Zoom in map',
        zoomOut: 'Zoom out map',
        resetZoom: 'Reset map view',
        highConc: 'High concentration',
        medConc: 'Medium concentration',
        lowConc: 'Low concentration',
        hint: 'Drag to pan · Use + / − to zoom · Hover points for details',
        estCapacity: 'Est. capacity:',
        mainPlayers: 'Main players:',
        seriesHeat: 'Heat',
        seriesHubs: 'Data Center Hubs',
      },
      globalInvestmentsTitle: 'Global investments (in BRL/year)',
      globalInvestmentsIntro:
        'AI companies invest heavily across infrastructure and research. This chart compares global AI spending with other major worldwide industries.',
      globalInvestmentsBars: [
        { value: '11.5T', label: 'Clean energy' },
        { value: '8.2T', label: 'Public health' },
        { value: '6.6T', label: 'Construction' },
        { value: '5.5T', label: 'Education' },
        { value: '4.1T', label: 'Automotive' },
        { value: '2.8T', label: 'Telecom' },
        { value: '2.2T', label: 'AI infra.' },
        { value: '1.4T', label: 'AI (private)' },
        { value: '490B', label: 'Crypto assets' },
      ],
    },
    modeloAberto: {
      launchDate: 'Release date:',
      countryOfOrigin: 'Country of origin:',
      flagAlt: (country) => `Flag of ${country}`,
      compareThisModel: 'Compare this model',
      thisModelIs: 'This model is: ',
      metricsOf: (dec, tot) => `${dec} of ${tot} disclosed metrics`,
      metricsCount: (dec, tot) => `${dec}/${tot} metrics`,
      criteriaFootnote:
        'A criterion is marked as disclosed only when data exists for the year prior to the current year',
      colCriterion: 'Criterion',
      colDeclared: 'Disclosed?',
      colYears: 'Disclosure years',
      showLess: 'Show less',
      showMore: (rem) => `Show more (${rem} metrics)`,
      viewDataSectionTitle: 'Explore model data by area:',
      notDeclared: 'Not disclosed',
      dataNotDeclared: 'Data not disclosed',
      barChartAria: (title) => `Bar chart: ${title}`,
      donutChartAria: (title) => `Donut chart: ${title}`,
      yes: 'Yes',
      no: 'No',
      partial: 'Partial',
      partialMmlu: 'Partial (MMLU)',
      hallucinationNotDeclared: 'Hallucination rate undisclosed',
      areas: {
        ambiental: {
          title: 'Environmental impact & sustainability',
          chips: ['CO2 per prompt', 'Electricity per prompt', 'Water per prompt'],
        },
        acesso: {
          title: 'Access & distribution',
          chips: ['Free tier', 'Capabilities', 'Plans'],
        },
        recursos: {
          title: 'Resources & infrastructure',
          chips: ['Clean energy', 'Data centers', 'Water replenishment'],
        },
        dados: {
          title: 'Data & intellectual property',
          chips: ['Ethical training?', 'Uses web scraping?', 'Trains on your chats?'],
        },
        resultados: {
          title: 'Results & performance',
          chips: ['Accuracy', 'Hallucinations', 'Labor market'],
        },
        desenvolvimento: {
          title: 'Development & operation',
          chips: ['Multimodality', 'Context window', 'Multi-agent'],
        },
        ods: {
          title: 'Aligned UN SDGs',
          chips: ['Environmental SDGs', 'Infrastructure', 'Partnerships (UN)'],
        },
      },
      odsChipsMap: {
        'ODS Ambientais': 'Environmental SDGs',
        Infraestrutura: 'Infrastructure',
        'Parcerias (ONU)': 'Partnerships (UN)',
        'ODS Sociais': 'Social SDGs',
        'ODS Tecnológicas': 'Tech SDGs',
        'ODS Políticas': 'Policy SDGs',
      },
      kpiLegends: {
        'Usuários anuais': 'Annual users',
        'Custo de operação e manutenção': 'Operation & maintenance cost',
        'Dono da IA': 'AI owner',
      },
      metricTopics: {
        'Emissão de CO₂ por prompt': 'CO₂ emissions per prompt',
        'Consumo elétrico por prompt': 'Electricity consumption per prompt',
        'Consumo hídrico por prompt': 'Water consumption per prompt',
        'Média dos poluentes e gastos': 'Average emissions & resource use',
        'Reposição de água doce (2025)': 'Freshwater replenishment (2025)',
        'Consumo de energia dos data centers vs. setor':
          'Data center energy consumption vs. industry',
        'Crescimento de demanda elétrica e emissões': 'Electricity demand & emissions growth',
        'Reposição de água doce vs. meta 2030': 'Freshwater replenishment vs. 2030 target',
        'Emissões com energia limpa': 'Clean-energy emissions share',
        'Taxa de acerto por complexidade do tema': 'Accuracy rate by topic complexity',
        'Uso no mercado de trabalho': 'Workplace adoption',
        'Precisão ao responder questões': 'Question-answering accuracy',
        'Precisão geral do modelo': 'Overall model accuracy',
        'Gratuito?': 'Free tier available?',
        'Funciona via navegador e aplicativo?': 'Works on web & mobile app?',
        'Tem plano pago?': 'Paid plan available?',
        'Há possibilidade de integração?': 'Supports API / integrations?',
        'Funciona localmente sem internet?': 'Runs locally offline?',
        'Armazena dados corporativos no Brasil?': 'Stores enterprise data in Brazil?',
        'Usa dados públicos e licenciados no treino?': 'Uses public & licensed training data?',
        'Utiliza busca na web em tempo real?': 'Uses real-time web search?',
        'Conversas gratuitas treinam o modelo?': 'Do free chats train the model?',
        'Requer atribuição à ferramenta?': 'Requires attribution to the tool?',
        'Permite desativar histórico de treino?': 'Allows opting out of training history?',
        'Uso de arquivos via integração no treinamento':
          'Training use of files sent via integrations',
        'Processa texto, áudio, imagem e vídeo?': 'Processes text, audio, image & video?',
        'Possui janela de contexto estendida?': 'Extended context window?',
        'Coordena múltiplos agentes?': 'Coordinates multiple agents?',
        'Integra-se a ferramentas de produtividade?': 'Integrates with productivity tools?',
        'Exige revisão humana?': 'Requires human review?',
        'Divulga código-fonte ou pesos do modelo?': 'Discloses source code or model weights?',
        'Alinhamento aos ODS da ONU': 'Alignment with UN SDGs',
      },
      chartTitles: {
        'Emissão de CO2 por prompt (gramas)': 'CO2 emissions per prompt (grams)',
        'Consumo elétrico por prompt (Watt hora)': 'Electricity per prompt (Watt-hours)',
        'Consumo hídrico por prompt (mililitros)': 'Water consumption per prompt (milliliters)',
        'Média dos poluentes e gastos de todos os anos':
          'Multi-year average emissions & resource use',
        'Reposição de água doce (2025)': 'Freshwater replenishment (2025)',
        'Consumo de energia dos data centers vs. setor':
          'Data center energy use vs. industry average',
        'Crescimento de demanda elétrica e emissões (%)':
          'Electricity demand & emissions growth (%)',
        'Reposição de água doce vs. meta 2030 (%)': 'Freshwater replenishment vs. 2030 target (%)',
        'Emissões com energia limpa': 'Clean-energy emissions share',
        'Taxa de acerto por complexidade do tema (%)': 'Accuracy rate by topic complexity (%)',
        'Uso no mercado de trabalho — Jul/2026 (%)': 'Workplace adoption — Jul/2026 (%)',
        'Precisão ao responder questões': 'Question-answering accuracy',
        'Precisão geral do modelo': 'Overall model accuracy',
      },
      chartLabels: {
        Poluentes: 'Pollutants',
        Energia: 'Energy',
        Água: 'Water',
        'Água reposta (29 bi L)': 'Replenished (29B L)',
        'Água reposta': 'Replenished',
        'Não reposta': 'Not replenished',
        'Economia frente ao setor': 'Savings vs. industry',
        'Últ. ano (energia)': 'Last yr (energy)',
        'Emissões (2019+)': 'Emissions (2019+)',
        'Energia (2019+)': 'Energy (2019+)',
        '2025 (29 bi L)': '2025 (29B L)',
        'Meta 2030': '2030 Target',
        'Emissões limpas': 'Clean emissions',
        'Emissões normais': 'Standard emissions',
        'Simples / CDC': 'Basic / CDC',
        'Prevenção (saúde)': 'Prevention (health)',
        'Dir. técnicas (saúde)': 'Clinical guidelines',
        'Uso diário': 'Daily use',
        '~20% das tarefas': '~20% of tasks',
        'Uso massivo (>75%)': 'Heavy use (>75%)',
        Acerto: 'Accurate',
        'Erro / imprecisão': 'Error / inaccuracy',
        'Consumo ': 'Usage: ',
      },
      qaQuestions: {
        'Gratuito?': 'Free tier available?',
        'Funciona via navegador e aplicativo?': 'Works on web & mobile app?',
        'Tem plano pago?': 'Paid plan available?',
        'Há possibilidade de integração?': 'Supports API / integrations?',
        'Funciona localmente sem internet?': 'Runs locally offline?',
        'Armazena dados corporativos no Brasil?': 'Stores enterprise data in Brazil?',
        'Usa dados públicos e licenciados no treino?': 'Uses public & licensed training data?',
        'Utiliza busca na web em tempo real?': 'Uses real-time web search?',
        'Conversas gratuitas treinam o modelo?': 'Do free chats train the model?',
        'Requer atribuição à ferramenta?': 'Requires attribution to the tool?',
        'Permite desativar histórico de treino?': 'Allows opting out of training history?',
        'Em caso de integração, utiliza seus arquivos para treinamento?':
          'When integrated, are your files used for training?',
        'Processa texto, áudio, imagem e vídeo?': 'Processes text, audio, image & video?',
        'Possui janela de contexto estendida?': 'Extended context window?',
        'Coordena múltiplos agentes?': 'Coordinates multiple agents?',
        'Integra-se a ferramentas de produtividade?': 'Integrates with productivity tools?',
        'Exige revisão humana?': 'Requires human review?',
        'Divulga código-fonte ou pesos do modelo?': 'Discloses source code or model weights?',
      },
      countries: {
        'Estados Unidos': 'United States',
        China: 'China',
        França: 'France',
        Canadá: 'Canada',
        Brasil: 'Brazil',
      },
      odsCatalog: {
        '3': { tag: 'HEALTH', title: 'SDG 3 — Good Health and Well-Being' },
        '4': { tag: 'EDUCATION', title: 'SDG 4 — Quality Education' },
        '6': { tag: 'CLEAN WATER', title: 'SDG 6 — Clean Water and Sanitation' },
        '7': { tag: 'CLEAN ENERGY', title: 'SDG 7 — Affordable and Clean Energy' },
        '8': { tag: 'DECENT WORK', title: 'SDG 8 — Decent Work and Economic Growth' },
        '9': { tag: 'INNOVATION', title: 'SDG 9 — Industry, Innovation and Infrastructure' },
        '10': { tag: 'EQUALITY', title: 'SDG 10 — Reduced Inequalities' },
        '12': { tag: 'CONSUMPTION', title: 'SDG 12 — Responsible Consumption and Production' },
        '13': { tag: 'CLIMATE', title: 'SDG 13 — Climate Action' },
        '16': { tag: 'JUSTICE', title: 'SDG 16 — Peace, Justice and Strong Institutions' },
        '17': { tag: 'PARTNERSHIPS', title: 'SDG 17 — Partnerships for the Goals' },
      },
      ods7EducationTitle: 'SDG 7 — Education',
      ods7EducationTag: 'EDUCATION',
    },
    comparar: {
      title: 'Model comparison',
      intro:
        'Select two artificial intelligence models to compare side by side their transparency score, environmental footprint, resource efficiency, data policy, performance, and alignment with the UN Sustainable Development Goals (SDGs).',
      selectFirstModel: 'Select first model',
      selectSecondModel: 'Select second model',
      launchedOn: 'Launched on',
      verdictTitle: 'Verdict:',
      sameModelLine1: (name) => `You selected the same model (${name}) on both sides.`,
      sameModelLine2: 'Choose a different second model to compare.',
      moreTransparent: (w, wD, wT, lD, lT) =>
        `${w} is more transparent (${wD}/${wT} vs. ${lD}/${lT} metrics)`,
      transparencyTie: (d, t) => `Tie in transparency (${d}/${t} disclosed metrics)`,
      moreSustainable: (w) => `${w} is more sustainable`,
      equivalentSustainability: 'Equivalent environmental performance',
      higherAccuracy: (w, wA, lA) => `${w} has higher accuracy (${wA}% vs. ${lA}%)`,
      transparencyComparisonTitle: 'Transparency comparison',
      declaredMetricsPct: (d, t, pct) => `${d}/${t} disclosed metrics (${pct}%)`,
      dataComparisonTitle: 'Data comparison',
      criterionCol: 'Criterion',
      barComparisonAria: (title, left, right) =>
        `Bar comparison: ${title} (${left} vs ${right})`,
      target2030: '2030 Target',
      sdgCount: (count) => `${count} SDGs`,
      sdgPrefix: 'SDG',
      areas: {
        ambiental: {
          title: 'Environmental impact & sustainability',
          chips: ['CO₂ per prompt', 'Electricity', 'Water use'],
        },
        acesso: {
          title: 'Access & distribution',
          chips: ['Free tier', 'Capabilities', 'Plans'],
        },
        recursos: {
          title: 'Resources & infrastructure',
          chips: ['Clean energy', 'Data centers', 'Water replenishment'],
        },
        dados: {
          title: 'Data & intellectual property',
          chips: ['Ethical training?', 'Web scraping', 'Chats in training'],
        },
        resultados: {
          title: 'Results & performance',
          chips: ['Accuracy', 'Hallucinations', 'Labor market'],
        },
        desenvolvimento: {
          title: 'Development & operation',
          chips: ['Multimodality', 'Context window', 'Multi-agent'],
        },
        ods: {
          title: 'Aligned UN SDGs',
          chips: ['Social SDGs', 'Environmental SDGs', 'Partnerships (UN)'],
        },
      },
    },
  },

  zh: {
    meta: {
      documentTitle: 'Transparênc.IA — 人工智能透明度门户',
    },
    nav: {
      home: '首页',
      modelos: '模型',
      fontes: '来源',
      dados: '数据',
      sobre: '关于',
      compararModelo: '对比模型',
      selectLanguage: '选择语言',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      mainNavLabel: '主导航',
      mobileNavLabel: '移动端导航',
    },
    footer: {
      description: '人工智能模型信息透明度门户，专注于提供关于各项 AI 技术的准确与公开数据。',
      navLabel: '页脚链接',
      copyright: '© 2026，保留所有权利。',
    },
    starRating: {
      sectionLabel: '体验评分',
      title: '您对该页面的使用体验如何？',
      description: '该评分针对搜索和浏览体验，而非页面中列出的 AI 产品。选择后您也可以补充原因。',
      radioGroupLabel: '1 至 5 星评分',
      starSingular: '星',
      starPlural: '星',
      submitted: (rating) => `已提交评分（${rating}/5），感谢您的反馈！`,
      submitButton: '提交评分',
    },
    home: {
      subtitleLine1: '人工智能模型信息透明度门户，',
      subtitleLine2: '专注于提供准确、可查证的 AI 技术公开数据。',
      heroLead: '在本门户中，您可以浏览各类人工智能模型，深入分析其披露数据并进行横向对比。',
      ctaCompare: '对比模型',
      ctaAllModels: '查看全部模型',
      scrollToAreas: '滚动至核心维度',
      grandesAreasLabel: '核心维度',
      grandesAreas: [
        { titulo: '环境影响与可持续性', imageAlt: '绿色田野中发电的风力涡轮机' },
        { titulo: '资源与基础设施', imageAlt: '数据中心内蓝色照明的现代服务器机架' },
        { titulo: '结果与性能表现', imageAlt: '笔记本电脑屏幕上的性能分析图表与指标' },
        { titulo: '社会与人文影响', imageAlt: '多元团队在现代办公室协作使用数字技术' },
        { titulo: '开发与运行机制', imageAlt: '开发者在深色显示器上编写源代码' },
        { titulo: '访问与分发方式', imageAlt: '使用笔记本电脑进行数字连接的用户' },
        { titulo: '数据与知识产权', imageAlt: '象征结构化知识与档案的现代图书馆' },
        { titulo: '隐私与安全性', imageAlt: '显示数字安全锁图标的笔记本电脑' },
      ],
      dadosGlobaisTitle: '全球数据',
      kpis: [
        { numero: 'R$ 1950亿', legenda: '运营与维护成本' },
        { numero: 'R$ 2.2万亿', legenda: '硬件与基础设施成本' },
        { numero: 'R$ 5.5亿', legenda: '模型训练成本' },
        { numero: 'R$ 1.4万亿', legenda: '全球 AI 私人投资总额' },
      ],
      donuts: [
        { titulo: '碳排放占比', slices: ['能源', '工业', '农牧业', '交通'] },
        { titulo: '能源消耗占比', slices: ['工业', '居民', '商业', 'IT及其他'] },
        { titulo: '水资源消耗占比', slices: ['农业', '工业', '城市用水'] },
      ],
      ctaAllData: '查看全部数据',
      fontesTitle: '研究来源',
      fontesPreview: [
        {
          titulo: 'Stanford AI Index Report 2025：全球 AI 投资、成本与透明度全景报告',
          imageAlt: '靛蓝色灯光下的服务器基础设施与网络线缆',
        },
        {
          titulo: 'IEA — Energy and AI：2030 年前数据中心电力与水资源消耗预测',
          imageAlt: '水面漂浮太阳能电池板航拍图',
        },
        {
          titulo: 'Stanford CRFM — 基础模型透明度指数 (FMTI)',
          imageAlt: '研究桌上的科学论文、图表与治理报告',
        },
      ],
      ctaAllSources: '查看全部来源',
      iniciativaTitle: '项目倡议',
      iniciativaImgAlt: '年轻的设计与研究团队使用笔记本电脑和资料协作',
      iniciativaBody:
        'Transparênc.IA 是一个面向公众的人工智能信息透明门户。我们的使命是公开与 AI 工具相关的关键数据，帮助用户对所使用的智能系统进行理性评估。通过深入研究，我们致力于以清晰、连贯的方式呈现每一项指标。',
      ctaAbout: '了解项目',
      valoresTitle: '核心价值观',
      valores: [
        { titulo: '透明度', descricao: '清晰揭示每个 AI 模型的运作方式' },
        { titulo: '责任感', descricao: '理性审视社会与环境层面的影响' },
        { titulo: '隐私保护', descricao: '明确个人数据的收集与使用边界' },
        { titulo: '公平性', descricao: '让所有人平等获取 AI 相关信息' },
        { titulo: '安全性', descricao: '关注可靠、可审计的技术实践' },
        { titulo: '协作共享', descricao: '联合社区与学界开展开放研究' },
      ],
      origemDadosTitle: '数据来源',
      origemDadosBody:
        '为确保数据的清晰与高度透明，本网站所有信息均来自严谨且可信的研究渠道，涵盖专业科技研究平台、同行评审学术论文以及人工智能企业发布的官方披露报告。',
      origemDadosImgAlt: '靛蓝色发光线条与节点构成的网络图谱',
      curadoriaTitle: '数据策展流程',
      curadoria: [
        { titulo: '来源甄选', descricao: '学术论文、官方报告与公开数据库' },
        { titulo: '时效追踪', descricao: '优先采用最新数据并保留年度历史' },
        { titulo: '相关性评估', descricao: '聚焦环境、社会与治理影响力指标' },
        { titulo: '交叉核验', descricao: '多源核对并明确标注未披露信息' },
      ],
    },
    sobre: {
      title: '关于项目',
      intro:
        'Transparênc.IA 是一个面向公众的人工智能信息透明门户。我们的使命是公开与 AI 工具相关的关键数据，帮助用户对所使用的智能系统进行理性评估。通过深入研究，我们致力于以清晰、连贯的方式呈现每一项指标。',
      valoresTitle: '我们的价值观',
      historiaTitle: '项目历程',
      historiaP1:
        '该项目源于打造一个可靠 AI 信息来源的初衷。创始团队由设计专业学生组成，他们在日常学习和项目中不断探讨同一个问题：与人工智能深度协作真的是明智之举吗？',
      historiaP2:
        '通过对设计各细分领域的调研，团队发现 AI 的融入已不可逆转。各类软件纷纷引入生成式功能，搜索平台依赖 AI 提供答案，这一工具不仅改变了设计流程，也深刻影响了各行各业。随着工作与 AI 联系日益紧密，人们对其真实影响的疑虑也在不断加深。',
      historiaImg1Alt: '学生和设计师在现代工作室围绕笔记本电脑协作',
      historiaImg2Alt: '研究人员和专业人士围桌分析图表与数据',
      historiaP3:
        '因此，Transparênc.IA 应运而生，旨在解答大众关于 AI 的常见疑问。作为透明度门户，它尽可能全面地收集从训练数据集到社会与环境足迹的各类信息；公开数据完整呈现，未披露内容明确标注，帮助企业、从业者和普通用户做出明智判断。',
      impactoTitle: '项目影响力',
      impactoKpis: [
        { numero: '24+', legenda: '已分析模型' },
        { numero: '85+', legenda: '已核验来源' },
        { numero: '420+', legenda: '已发布指标' },
        { numero: '1.2万', legenda: '触达人数' },
        { numero: '1', legenda: '机构合作伙伴' },
        { numero: '14', legenda: '覆盖国家数' },
      ],
      parceirosTitle: '合作伙伴',
      utfprAlt: '巴拉那联邦理工大学 (UTFPR) 官方标志',
    },
    modelos: {
      title: '模型库',
      intro:
        '本网站收录了多款主流人工智能模型的透明档案，您可以点击查看每款模型的能耗、隐私、数据政策与合规表现。',
      searchPlaceholder: '搜索模型名称',
      filtersLabel: '筛选：',
      sectorPlaceholder: '领域',
      sortPlaceholder: '排序方式',
      allSectors: '全部领域',
      sortOptions: {
        recent: '最新发布',
        transparent: '透明度最高',
        alpha: '按字母顺序',
      },
      gridViewLabel: '网格视图',
      listViewLabel: '列表视图',
      recentTitle: '最新收录',
      allTitle: '全部模型',
      launchedOn: '发布于',
      sectors: {
        Geral: '通用',
        Saúde: '医疗健康',
        Educação: '教育',
        Justiça: '司法合规',
        Finanças: '金融',
      },
      transparency: {
        'Muito transparente': '高度透明',
        Transparente: '透明',
        'Transparência média': '中等透明',
        'Pouco transparente': '透明度低',
      },
      transparencyBanner: {
        'Muito transparente': '高度透明！',
        Transparente: '透明',
        'Transparência média': '中等透明',
        'Pouco transparente': '透明度低',
      },
    },
    fontes: {
      title: '研究来源',
      intro:
        '在 Transparênc.IA，您可以查阅涵盖人工智能多维度议题的权威数据源，包括学术论文、官方报告和专业技术门户。',
      searchPlaceholder: '搜索研究来源',
      filtersLabel: '筛选：',
      themePlaceholder: '主题',
      typeOrderPlaceholder: '类型 / 排序',
      allThemes: '全部主题',
      orderOptions: {
        recent: '最新发布',
        reports: '官方报告',
        articles: '学术文章',
        portals: '技术门户',
        alpha: '按字母顺序',
      },
      recentTitle: '最新来源',
      allTitle: '全部来源',
      publishedOn: '发布于',
      themes: {
        Transparência: '透明度',
        Sustentabilidade: '可持续性',
        Governança: '治理规范',
        Dados: '数据研究',
        Educação: '教育应用',
      },
      typeBadges: {
        Relatório: '官方报告',
        Artigo: '学术论文',
        Portal: '技术门户',
      },
    },
    dados: {
      title: '全球数据',
      intro:
        '本页汇总了来自全球多个国家最新权威渠道的人工智能宏观数据，保留年度历史记录，助力您从全球视角审视 AI 技术带来的资源消耗与投资格局。',
      kpis: [
        { numero: 'R$ 1950亿', legenda: '运营与维护成本' },
        { numero: 'R$ 2.2万亿', legenda: '硬件与基础设施成本' },
        { numero: 'R$ 5.5亿', legenda: '模型训练成本' },
        { numero: 'R$ 1.4万亿', legenda: '全球 AI 私人投资总额' },
        { numero: '460 TWh', legenda: '数据中心年耗电量' },
        { numero: '1.5%', legenda: '占全球总用电量比例 (IEA)' },
      ],
      totalInvestmentsTitle: '总投资趋势',
      investmentChartAria: '全球 AI 总投资演变折线图 (2019–2026)',
      investmentSeries: {
        infra: '基础设施与芯片',
        privado: '私人投资',
        generativa: '生成式 AI',
      },
      formatBillionsTooltip: (val) => `R$ ${String(val)}0 亿`,
      formatBillionsAxis: (val) =>
        val === 0 ? '0' : val >= 1000 ? `${(val / 1000).toFixed(1)}万亿` : `${val}B`,
      investmentTitle: '投资结构',
      investmentP1:
        '构建人工智能系统的投资分布在不同阶段。企业绝大部分成本投入在基础研发、架构测试以及前期预训练实验中，而最终发布阶段的正式训练成本占比相对较小。',
      investmentP2:
        '为支撑高昂算力与研发开支，AI 企业通常与大型投资机构及股东合作；然而，前沿模型的巨额投入并不总能迅速带来商业回报。',
      ctaAllModels: '查看全部模型',
      waterConsumptionTitle: '主流大模型水资源消耗',
      waterConsumptionIntro:
        '为支撑庞大数据集训练与数据中心散热，AI 企业需要消耗大量淡水。以下图表展示了全球资源占比及 ChatGPT、Gemini 等代表性模型的耗水背景。',
      largestModelsTitle: '主流大模型资源消耗',
      largestModelsP1:
        '头部 AI 模型的数据揭示了惊人的资源消耗：仅一次包含 20 至 50 个问题的普通对话，其间接耗水量就相当于一瓶 500 毫升的瓶装水。',
      largestModelsP2:
        '按全球用户规模推算，单次提问约耗电 0.05 Wh，全球日总耗电量足以点亮数百万家庭。随着未来模型参数与推理需求增长，AI 能源消耗预计将持续攀升。',
      spendingChartTitle: '高用户量 AI 方案年度估算支出（雷亚尔）',
      spendingChartAria: '高用户量 AI 方案年度估算支出柱状图',
      formatSpendingTooltip: (name, val) => `${name}：<b>R$ ${val}B / 年</b>`,
      formatSpendingBarLabel: (val) => `${val}B`,
      formatSpendingAxis: (val) => (val === 0 ? '0' : `${val}B`),
      heatmapTitle: '全球数据中心热力图',
      heatmapIntro:
        '热力图展示了全球主要 AI 数据中心集群的分布密度与能耗强度，直观呈现各地区算力基础设施的生态足迹。',
      regions: {
        all: '全部数据中心',
        na: '北美地区',
        eu: '欧洲地区',
        apac: '亚太地区',
        latam: '拉丁美洲',
      },
      heatmap: {
        ariaLabel: (region) => `交互式 AI 数据中心热力图（${region}）`,
        zoomIn: '放大地图',
        zoomOut: '缩小地图',
        resetZoom: '重置地图视图',
        highConc: '高密度聚集',
        medConc: '中等密度',
        lowConc: '低密度分布',
        hint: '拖动平移地图 · 使用 + / − 缩放 · 悬停圆点查看详情',
        estCapacity: '估算装机容量：',
        mainPlayers: '主要运营商：',
        seriesHeat: '热力分布',
        seriesHubs: '数据中心枢纽',
      },
      globalInvestmentsTitle: '全球年度投资对比（雷亚尔/年）',
      globalInvestmentsIntro:
        'AI 企业在基础设施与研发上投入巨大。通过以下对比，可以直观了解人工智能与全球其他支柱产业的年度投资规模差异。',
      globalInvestmentsBars: [
        { value: '11.5万亿', label: '清洁能源' },
        { value: '8.2万亿', label: '公共卫生' },
        { value: '6.6万亿', label: '建筑工程' },
        { value: '5.5万亿', label: '教育事业' },
        { value: '4.1万亿', label: '汽车工业' },
        { value: '2.8万亿', label: '电信通信' },
        { value: '2.2万亿', label: 'AI 基础设施' },
        { value: '1.4万亿', label: 'AI 私人投资' },
        { value: '4900亿', label: '加密资产' },
      ],
    },
    modeloAberto: {
      launchDate: '发布日期：',
      countryOfOrigin: '所属国家：',
      flagAlt: (country) => `${country}国旗`,
      compareThisModel: '对比此模型',
      thisModelIs: '该模型透明度评级：',
      metricsOf: (dec, tot) => `已披露 ${dec} / ${tot} 项指标`,
      metricsCount: (dec, tot) => `${dec}/${tot} 项指标`,
      criteriaFootnote: '仅当存在上一年度公开数据时，该指标才会被标记为“已披露”',
      colCriterion: '评估指标',
      colDeclared: '是否披露？',
      colYears: '披露年份',
      showLess: '收起',
      showMore: (rem) => `查看更多（其余 ${rem} 项指标）`,
      viewDataSectionTitle: '按维度查看模型详细数据：',
      notDeclared: '未披露',
      dataNotDeclared: '数据未披露',
      barChartAria: (title) => `柱状图：${title}`,
      donutChartAria: (title) => `环形图：${title}`,
      yes: '是',
      no: '否',
      partial: '部分披露',
      partialMmlu: '部分披露 (MMLU)',
      hallucinationNotDeclared: '幻觉率未披露',
      areas: {
        ambiental: {
          title: '环境影响与可持续性',
          chips: ['单次提问碳排放', '单次提问耗电量', '单次提问耗水量'],
        },
        acesso: {
          title: '访问与分发方式',
          chips: ['是否免费', '功能形态', '订阅方案'],
        },
        recursos: {
          title: '资源与基础设施',
          chips: ['清洁能源', '数据中心', '淡水回补'],
        },
        dados: {
          title: '数据与知识产权',
          chips: ['伦理训练？', '网页抓取？', '对话用于训练？'],
        },
        resultados: {
          title: '结果与性能表现',
          chips: ['准确率', '幻觉问题', '职场应用'],
        },
        desenvolvimento: {
          title: '开发与运行机制',
          chips: ['多模态能力', '上下文窗口', '多智能体'],
        },
        ods: {
          title: '契合的联合国可持续发展目标 (ODS)',
          chips: ['环境目标', '基础设施', '联合国伙伴关系'],
        },
      },
      odsChipsMap: {
        'ODS Ambientais': '环境目标',
        Infraestrutura: '基础设施',
        'Parcerias (ONU)': '联合国伙伴关系',
        'ODS Sociais': '社会目标',
        'ODS Tecnológicas': '技术目标',
        'ODS Políticas': '治理目标',
      },
      kpiLegends: {
        'Usuários anuais': '年度用户规模',
        'Custo de operação e manutenção': '运营与维护成本',
        'Dono da IA': '研发机构',
      },
      metricTopics: {
        'Emissão de CO₂ por prompt': '单次提问 CO₂ 排放量',
        'Consumo elétrico por prompt': '单次提问耗电量',
        'Consumo hídrico por prompt': '单次提问耗水量',
        'Média dos poluentes e gastos': '历年污染与资源消耗均值',
        'Reposição de água doce (2025)': '淡水回补率 (2025)',
        'Consumo de energia dos data centers vs. setor': '数据中心能耗对比行业均值',
        'Crescimento de demanda elétrica e emissões': '电力需求与排放增长率',
        'Reposição de água doce vs. meta 2030': '淡水回补率对比 2030 目标',
        'Emissões com energia limpa': '清洁能源排放占比',
        'Taxa de acerto por complexidade do tema': '不同复杂度主题准确率',
        'Uso no mercado de trabalho': '职场渗透率',
        'Precisão ao responder questões': '问答准确率',
        'Precisão geral do modelo': '模型综合准确率',
        'Gratuito?': '是否提供免费版？',
        'Funciona via navegador e aplicativo?': '支持网页与移动端应用？',
        'Tem plano pago?': '是否提供付费订阅？',
        'Há possibilidade de integração?': '支持 API 与系统集成？',
        'Funciona localmente sem internet?': '支持离线本地运行？',
        'Armazena dados corporativos no Brasil?': '支持巴西本地企业数据存储？',
        'Usa dados públicos e licenciados no treino?': '使用公开与授权数据训练？',
        'Utiliza busca na web em tempo real?': '支持实时联网搜索？',
        'Conversas gratuitas treinam o modelo?': '免费版对话是否用于训练？',
        'Requer atribuição à ferramenta?': '输出是否要求署名工具？',
        'Permite desativar histórico de treino?': '允许关闭训练历史记录？',
        'Uso de arquivos via integração no treinamento': '集成上传文件是否用于训练',
        'Processa texto, áudio, imagem e vídeo?': '支持文本、音频、图像与视频？',
        'Possui janela de contexto estendida?': '支持超长上下文窗口？',
        'Coordena múltiplos agentes?': '支持多智能体协同？',
        'Integra-se a ferramentas de produtividade?': '集成办公与生产力工具？',
        'Exige revisão humana?': '是否需要人工复核？',
        'Divulga código-fonte ou pesos do modelo?': '是否公开源代码或模型权重？',
        'Alinhamento aos ODS da ONU': '联合国可持续发展目标 (ODS) 契合度',
      },
      chartTitles: {
        'Emissão de CO2 por prompt (gramas)': '单次提问 CO2 排放量（克）',
        'Consumo elétrico por prompt (Watt hora)': '单次提问耗电量（瓦时）',
        'Consumo hídrico por prompt (mililitros)': '单次提问耗水量（毫升）',
        'Média dos poluentes e gastos de todos os anos': '历年污染与资源消耗平均占比',
        'Reposição de água doce (2025)': '淡水回补比例 (2025)',
        'Consumo de energia dos data centers vs. setor': '数据中心能耗对比行业水平',
        'Crescimento de demanda elétrica e emissões (%)': '电力需求与排放增长率 (%)',
        'Reposição de água doce vs. meta 2030 (%)': '淡水回补率对比 2030 目标 (%)',
        'Emissões com energia limpa': '清洁能源占比',
        'Taxa de acerto por complexidade do tema (%)': '按主题复杂度的回答准确率 (%)',
        'Uso no mercado de trabalho — Jul/2026 (%)': '职场使用情况 — 2026年7月 (%)',
        'Precisão ao responder questões': '问答准确率',
        'Precisão geral do modelo': '模型综合准确率',
      },
      chartLabels: {
        Poluentes: '污染物',
        Energia: '能源',
        Água: '水资源',
        'Água reposta (29 bi L)': '已回补水量 (290亿升)',
        'Água reposta': '已回补水量',
        'Não reposta': '未回补水量',
        'Economia frente ao setor': '相较行业节省',
        'Últ. ano (energia)': '近一年(能耗)',
        'Emissões (2019+)': '排放(2019+)',
        'Energia (2019+)': '能耗(2019+)',
        '2025 (29 bi L)': '2025 (290亿升)',
        'Meta 2030': '2030目标',
        'Emissões limpas': '清洁能源排放',
        'Emissões normais': '常规能源排放',
        'Simples / CDC': '基础 / 常识',
        'Prevenção (saúde)': '健康预防',
        'Dir. técnicas (saúde)': '临床技术指南',
        'Uso diário': '每日使用',
        '~20% das tarefas': '约20%任务',
        'Uso massivo (>75%)': '重度使用(>75%)',
        Acerto: '准确',
        'Erro / imprecisão': '误差 / 不准确',
        'Consumo ': '能耗：',
      },
      qaQuestions: {
        'Gratuito?': '是否提供免费版？',
        'Funciona via navegador e aplicativo?': '支持网页与移动端应用？',
        'Tem plano pago?': '是否提供付费订阅？',
        'Há possibilidade de integração?': '支持 API 与系统集成？',
        'Funciona localmente sem internet?': '支持离线本地运行？',
        'Armazena dados corporativos no Brasil?': '支持巴西本地企业数据存储？',
        'Usa dados públicos e licenciados no treino?': '使用公开与授权数据训练？',
        'Utiliza busca na web em tempo real?': '支持实时联网搜索？',
        'Conversas gratuitas treinam o modelo?': '免费版对话是否用于训练？',
        'Requer atribuição à ferramenta?': '输出是否要求署名工具？',
        'Permite desativar histórico de treino?': '允许关闭训练历史记录？',
        'Em caso de integração, utiliza seus arquivos para treinamento?':
          '集成调用时是否使用您的文件进行训练？',
        'Processa texto, áudio, imagem e vídeo?': '支持文本、音频、图像与视频？',
        'Possui janela de contexto estendida?': '支持超长上下文窗口？',
        'Coordena múltiplos agentes?': '支持多智能体协同？',
        'Integra-se a ferramentas de produtividade?': '集成办公与生产力工具？',
        'Exige revisão humana?': '是否需要人工复核？',
        'Divulga código-fonte ou pesos do modelo?': '是否公开源代码或模型权重？',
      },
      countries: {
        'Estados Unidos': '美国',
        China: '中国',
        França: '法国',
        Canadá: '加拿大',
        Brasil: '巴西',
      },
      odsCatalog: {
        '3': { tag: '良好健康', title: 'SDG 3 — 良好健康与福祉' },
        '4': { tag: '优质教育', title: 'SDG 4 — 优质教育' },
        '6': { tag: '清洁饮水', title: 'SDG 6 — 清洁饮水和卫生设施' },
        '7': { tag: '清洁能源', title: 'SDG 7 — 经济适用的清洁能源' },
        '8': { tag: '体面工作', title: 'SDG 8 — 体面工作和经济增长' },
        '9': { tag: '产业创新', title: 'SDG 9 — 产业、创新和基础设施' },
        '10': { tag: '减少不平等', title: 'SDG 10 — 减少不平等' },
        '12': { tag: '负责消费', title: 'SDG 12 — 负责任消费和生产' },
        '13': { tag: '气候行动', title: 'SDG 13 — 气候行动' },
        '16': { tag: '和平正义', title: 'SDG 16 — 和平、正义与强大机构' },
        '17': { tag: '伙伴关系', title: 'SDG 17 — 促进目标实现的伙伴关系' },
      },
      ods7EducationTitle: 'SDG 7 — 教育赋能',
      ods7EducationTag: '教育',
    },
    comparar: {
      title: '模型对比',
      intro:
        '选择两款人工智能模型，并排对比其透明度评级、环境足迹、资源效率、数据政策、准确率以及与联合国可持续发展目标 (SDG) 的契合度。',
      selectFirstModel: '选择第一个模型',
      selectSecondModel: '选择第二个模型',
      launchedOn: '发布于',
      verdictTitle: '对比结论：',
      sameModelLine1: (name) => `您在两侧选择了相同的模型（${name}）。`,
      sameModelLine2: '请选择另一款不同模型进行对比。',
      moreTransparent: (w, wD, wT, lD, lT) =>
        `${w} 透明度更高（${wD}/${wT} 对比 ${lD}/${lT} 项指标）`,
      transparencyTie: (d, t) => `两款模型透明度持平（均披露 ${d}/${t} 项指标）`,
      moreSustainable: (w) => `${w} 更具环境可持续性`,
      equivalentSustainability: '两款模型环境表现相当',
      higherAccuracy: (w, wA, lA) => `${w} 准确率更高（${wA}% 对比 ${lA}%）`,
      transparencyComparisonTitle: '透明度对比',
      declaredMetricsPct: (d, t, pct) => `已披露 ${d}/${t} 项指标 (${pct}%)`,
      dataComparisonTitle: '详细数据对比',
      criterionCol: '评估维度',
      barComparisonAria: (title, left, right) => `柱状对比图：${title}（${left} 对比 ${right}）`,
      target2030: '2030 目标',
      sdgCount: (count) => `${count} 项 SDG`,
      sdgPrefix: 'SDG',
      areas: {
        ambiental: {
          title: '环境影响与可持续性',
          chips: ['单次提问 CO₂', '电力消耗', '水资源消耗'],
        },
        acesso: {
          title: '访问与分发方式',
          chips: ['是否免费', '功能形态', '订阅方案'],
        },
        recursos: {
          title: '资源与基础设施',
          chips: ['清洁能源', '数据中心', '淡水回补'],
        },
        dados: {
          title: '数据与知识产权',
          chips: ['伦理训练？', '网页抓取', '对话参与训练'],
        },
        resultados: {
          title: '结果与性能表现',
          chips: ['准确率', '幻觉问题', '职场应用'],
        },
        desenvolvimento: {
          title: '开发与运行机制',
          chips: ['多模态能力', '上下文窗口', '多智能体'],
        },
        ods: {
          title: '契合的联合国可持续发展目标',
          chips: ['社会目标', '环境目标', '联合国伙伴关系'],
        },
      },
    },
  },
};
