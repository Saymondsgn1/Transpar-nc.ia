import React, { useState } from 'react';
import { Cta } from '../components/Cta';
import { GrandeNumero } from '../components/GrandeNumero';

type ModeloAbertoPageProps = {
  onNavigate: (path: string) => void;
};

type AreaKey =
  | 'ambiental'
  | 'acesso'
  | 'recursos'
  | 'dados'
  | 'resultados'
  | 'desenvolvimento'
  | 'ods';

type AccordionHeaderProps = {
  title: string;
  chips: string[];
  isOpen: boolean;
  onToggle: () => void;
  hasTopBorder?: boolean;
};

const AccordionHeader: React.FC<AccordionHeaderProps> = ({
  title,
  chips,
  isOpen,
  onToggle,
  hasTopBorder = true,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer group ${
        hasTopBorder ? 'border-t border-[#afafaf] pt-[18px]' : ''
      }`}
    >
      <div className="flex items-center gap-[18px] min-w-0">
        <div className="bg-[#d9d9d9] rounded-full shrink-0 size-[56px] sm:size-[73px]" />
        <div className="flex flex-col gap-[8px] items-start justify-center min-w-0">
          <span className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[20px] sm:text-[length:var(--size-h6)] break-words group-hover:text-[var(--cta-70)] transition-colors">
            {title}
          </span>
          <div className="flex flex-wrap gap-[10px] items-start">
            {chips.map((chip) => (
              <span
                key={chip}
                className="border-[1.5px] border-[var(--cta-40)] border-solid inline-flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                data-name="Chip - área"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span className="relative shrink-0 size-[24px] inline-flex items-center justify-center">
        <img
          alt=""
          src="/assets/7c70e5eb943ed2f2.svg"
          width={24}
          height={24}
          className={`block size-[24px] transition-transform duration-200 ${
            isOpen ? '' : 'rotate-180'
          }`}
        />
      </span>
    </button>
  );
};

type PromptBarDatum = {
  year: string;
  value?: string;
  heightPx?: number;
};

type PromptBarChartCardProps = {
  title: string;
  yLabels: string[];
  bars: PromptBarDatum[];
};

const PromptBarChartCard: React.FC<PromptBarChartCardProps> = ({
  title,
  yLabels,
  bars,
}) => {
  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[10px] min-h-[460px] items-center justify-center p-5 sm:p-[24px] rounded-[32px] w-full">
      <div className="flex items-center py-[10px] w-full">
        <h3 className="font-inter font-bold leading-normal text-[20px] sm:text-[length:var(--size-h6)] text-black text-left">
          {title}
        </h3>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="h-[343px] relative w-[583px] mx-auto" data-name="Gráfico de barra">
          <div className="absolute h-[277.927px] left-[64px] top-[12px] w-[511.14px]">
            <img alt="" src="/assets/bdd2d23096a02cc8.svg" className="block max-w-none size-full" />
          </div>

          <div className="absolute flex items-end justify-between left-[88px] top-[12px] h-[277.642px] w-[475px]">
            {bars.map((bar) => (
              <div key={bar.year} className="flex flex-col gap-[3px] items-center justify-end w-[35px]">
                {bar.heightPx !== undefined ? (
                  <>
                    <span className="font-inter font-semibold text-[length:var(--size-small)] text-[var(--text-dark)] text-center whitespace-nowrap">
                      {bar.value}
                    </span>
                    <div
                      style={{ height: `${bar.heightPx}px` }}
                      className="bg-[var(--cta-70)] w-[35px]"
                    />
                  </>
                ) : (
                  <img
                    alt="Dado não declarado"
                    title="Dado não declarado"
                    src="/assets/73825edaaab3aaf8.svg"
                    width={35}
                    height={35}
                    className="size-[34.85px] block"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="absolute flex flex-col font-inter font-semibold gap-[16px] items-end justify-center leading-normal left-0 text-[#afafaf] text-[length:var(--size-small)] text-right top-[-1.5px] w-[58px]">
            {yLabels.map((yl) => (
              <p key={yl} className="w-full">
                {yl}
              </p>
            ))}
          </div>

          <div className="absolute flex font-inter font-semibold items-center justify-between leading-normal left-[86px] text-[#afafaf] text-[length:var(--size-small)] text-center top-[310px] w-[480px] whitespace-nowrap">
            {bars.map((bar) => (
              <span key={bar.year}>{bar.year}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

type CategoryBarDatum = {
  label: string;
  value: string;
  heightPx: number;
};

type CategoryBarChartCardProps = {
  title: string;
  yLabels: string[];
  bars: CategoryBarDatum[];
};

const CategoryBarChartCard: React.FC<CategoryBarChartCardProps> = ({
  title,
  yLabels,
  bars,
}) => {
  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[10px] min-h-[460px] items-center justify-center p-5 sm:p-[24px] rounded-[32px] w-full">
      <div className="flex items-start py-[10px] w-full">
        <h3 className="font-inter font-bold leading-normal text-[20px] sm:text-[length:var(--size-h6)] text-black text-left">
          {title}
        </h3>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="h-[343px] relative w-[583px] mx-auto" data-name="Gráfico de barra">
          <div className="absolute h-[277.927px] left-[64px] top-[15px] w-[511.14px]">
            <img alt="" src="/assets/bdd2d23096a02cc8.svg" className="block max-w-none size-full" />
          </div>

          <div className="absolute flex h-[278px] items-end justify-around left-[78px] top-[14px] w-[486px]">
            {bars.map((bar) => (
              <div key={bar.label} className="flex flex-col gap-[3px] items-center justify-end">
                <span className="font-inter font-semibold text-[length:var(--size-small)] text-[var(--text-dark)] text-center whitespace-nowrap">
                  {bar.value}
                </span>
                <div
                  style={{ height: `${bar.heightPx}px` }}
                  className="bg-[var(--cta-70)] w-[35px]"
                />
              </div>
            ))}
          </div>

          <div className="absolute flex flex-col font-inter font-semibold gap-[16px] items-end justify-center leading-normal left-0 text-[#afafaf] text-[length:var(--size-small)] text-right top-[3px] w-[58px]">
            {yLabels.map((yl) => (
              <p key={yl} className="w-full">
                {yl}
              </p>
            ))}
          </div>

          <div className="absolute flex font-inter font-semibold items-center justify-around leading-normal left-[78px] text-[#afafaf] text-[length:var(--size-small)] text-center top-[312px] w-[486px] whitespace-nowrap">
            {bars.map((bar) => (
              <span key={bar.label}>{bar.label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CRITERIA_ROWS = [
  { criterio: 'Gasto hídrico', declarado: 'Sim', anos: '2024, 2025' },
  { criterio: 'Gasto com hardware', declarado: 'Não', anos: '2024' },
  { criterio: 'Critério 3', declarado: 'Sim', anos: '2024, 2025' },
  { criterio: 'Critério 4', declarado: 'Sim', anos: '2024, 2025' },
  { criterio: 'Critério 5', declarado: 'Sim', anos: '2024, 2025' },
];

const ACESSO_QA = [
  { q: 'Gratuito?', a: 'Sim', highlight: false },
  { q: 'Funciona via navegador e aplicativo?', a: 'Sim', highlight: true },
  { q: 'Tem plano pago?', a: 'Sim', highlight: true },
  { q: 'Há possibilidade de integração?', a: 'Sim', highlight: false },
  { q: 'Funciona localmente sem internet?', a: 'Sim', highlight: true },
  { q: 'Armazena dados corporativos no Brasil?', a: 'Sim', highlight: false },
];

const DADOS_QA = [
  { q: 'Usa dados públicos e licenciados no treino?', a: 'Sim', highlight: false },
  { q: 'Utiliza busca na web em tempo real?', a: 'Sim', highlight: true },
  { q: 'Conversas gratuitas treinam o modelo?', a: 'Sim', highlight: true },
  { q: 'Requer de atribuição a ferramenta?', a: 'Não', highlight: false },
  { q: 'Requer de atribuição a ferramenta?', a: 'Não', highlight: false },
  { q: 'Em caso de integração, utiliza seus arquivos para treinamento?', a: 'Sim', highlight: true },
];

const DESENVOLVIMENTO_QA = [
  { q: 'Processa texto, áudio, imagem e vídeo?', a: 'Sim', highlight: false },
  { q: 'Possui janela de contexto estendida?', a: 'Sim', highlight: true },
  { q: 'Coordena múltiplos agentes?', a: 'Sim', highlight: true },
  { q: 'Integra-se a ferramentas de produtividade?', a: 'Sim', highlight: false },
  { q: 'Exige revisão humana?', a: 'Sim', highlight: false },
  { q: 'Divulga código-fonte ou pesos do modelo?', a: 'Não', highlight: true },
];

const ODS_ITEMS = [
  {
    num: '7',
    tag: 'ENERGIA LIMPA',
    bg: '#fcc30b',
    icon: '/assets/0d0cd857ea3c4ea7.svg',
    title: 'ODS 7 — Energia Limpa e Acessível',
    desc: 'Contratação de 35 GW em energia renovável e redes elétricas inteligentes para data centers.',
  },
  {
    num: '13',
    tag: 'AÇÃO CLIMÁTICA',
    bg: '#3f7e44',
    icon: '/assets/13af9992379fd1af.svg',
    title: 'ODS 13 — Ação Contra o Clima',
    desc: 'IA para mitigar emissões e apoiar adaptação climática (Flood Hub e rotas econômicas no Maps).',
  },
  {
    num: '6',
    tag: 'ÁGUA POTÁVEL',
    bg: '#26bde2',
    icon: '/assets/806b5f931c47b1e4.svg',
    title: 'ODS 6 — Água Potável e Saneamento',
    desc: 'Gestão hídrica responsável e reposição de 78% da água consumida em 2025 (meta 120% até 2030).',
  },
  {
    num: '12',
    tag: 'CONSUMO',
    bg: '#bf8b2e',
    icon: '/assets/8f9e161aba18b140.svg',
    title: 'ODS 12 — Consumo e Produção',
    desc: 'Economia circular para reduzir resíduos em aterros, reutilizar servidores e usar materiais reciclados.',
  },
  {
    num: '9',
    tag: 'INOVAÇÃO',
    bg: '#fd6925',
    icon: '/assets/4432ba8248a68d33.svg',
    title: 'ODS 9 — Indústria e Infraestrutura',
    desc: 'Infraestrutura digital e poder computacional para pesquisas científicas e ambientais (Earth Engine).',
  },
  {
    num: '17',
    tag: 'PARCERIAS',
    bg: '#19486a',
    icon: '/assets/f0938145076664e9.svg',
    title: 'ODS 17 — Parcerias e Implementação',
    desc: 'Colaboração do Google.org com a ONU no UN Data Commons for the SDGs para monitorar os 17 ODS.',
  },
];

export const ModeloAbertoPage: React.FC<ModeloAbertoPageProps> = ({ onNavigate }) => {
  const [openAreas, setOpenAreas] = useState<Record<AreaKey, boolean>>({
    ambiental: true,
    acesso: true,
    recursos: true,
    dados: true,
    resultados: true,
    desenvolvimento: true,
    ods: true,
  });

  const toggleArea = (key: AreaKey) => {
    setOpenAreas((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[48px] lg:gap-[64px] items-start px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Modelo aberto"
    >
      {/* Hero do Modelo */}
      <section className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[32px] items-start p-5 sm:p-[24px] rounded-[13px] w-full">
        <div className="border-b border-[#afafaf] border-solid flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-[31px] w-full">
          <div className="flex gap-[12px] items-center">
            <div className="bg-white border border-[#afafaf] border-solid rounded-[12px] shrink-0 size-[80px] sm:size-[100px]" />
            <div className="flex flex-col gap-[8px] items-start justify-center">
              <div className="flex gap-[16px] sm:gap-[24px] items-center flex-wrap">
                <h1 className="font-inter font-bold leading-normal text-[28px] sm:text-[length:var(--size-h5)] text-black whitespace-nowrap">
                  Gemini
                </h1>
                <span
                  className="border-[1.5px] border-[var(--cta-70)] border-solid inline-flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-70)] whitespace-nowrap"
                  data-name="Chip - área"
                >
                  Geral
                </span>
              </div>
              <p className="font-inter font-semibold leading-normal text-[#afafaf] text-[length:var(--size-p)] whitespace-nowrap">
                Google
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[8px] items-start md:items-end justify-center">
            <div className="flex gap-[13px] items-center text-[length:var(--size-small)] whitespace-nowrap">
              <span className="font-inter font-normal text-[#afafaf]">
                Data de lançamento:
              </span>
              <span className="font-inter font-bold text-[var(--text-dark)]">
                12/12/2012
              </span>
            </div>
            <div className="flex gap-[12px] items-center">
              <span className="font-inter font-normal text-[#afafaf] text-[length:var(--size-small)] whitespace-nowrap">
                País de origem:
              </span>
              <div className="flex gap-[8px] items-center">
                <span className="font-inter font-bold text-[var(--text-dark)] text-[length:var(--size-small)] whitespace-nowrap">
                  Brasil
                </span>
                <img
                  alt="Bandeira do Brasil"
                  src="/assets/602b9911f9b0e71e.svg"
                  width={30}
                  height={30}
                  className="size-[30px] shrink-0 block"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[24px] items-start w-full">
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
            Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit.
          </p>
          <Cta
            propriedade1="Preenchido (escuro)"
            texto="Comparar este modelo"
            className="[&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
            onClick={() => onNavigate('/comparar')}
          />
        </div>
      </section>

      {/* 3 KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
        <GrandeNumero
          labelFirst
          legenda="Usuários anuais"
          numero="~12 bilhões"
          className="w-full"
        />
        <GrandeNumero
          labelFirst
          legenda="Custo de operação e manutenção"
          numero="R$ ~195 bilhões"
          className="w-full"
        />
        <GrandeNumero
          labelFirst
          legenda="Dono da IA"
          numero="Google"
          className="w-full"
        />
      </section>

      {/* Barra de transparência e Tabela de critérios */}
      <section className="flex flex-col gap-[32px] items-start w-full">
        <div className="flex flex-col gap-[12px] items-start w-full" data-name="Barra de progresso">
          <p className="font-inter font-semibold leading-normal text-[length:var(--size-small)] text-[var(--text-dark)]">
            <span>Este modelo é: </span>
            <span className="text-[#197f00]">Muito transparente!</span>
          </p>
          <div className="h-[20px] w-full relative overflow-hidden rounded-full bg-[var(--cta-10)]">
            <img
              alt="11 de 12 métricas declaradas"
              src="/assets/f4c5b3e481ea40bb.svg"
              className="block size-full object-cover"
            />
          </div>
          <div className="flex items-center justify-end w-full">
            <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
              11/12 métricas
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-[16px] items-end w-full">
          <p className="font-inter font-normal leading-normal text-[#afafaf] text-[16px] lg:text-[length:var(--size-p)] text-left sm:text-right w-full">
            Critério é dado como declarado somente caso existam dados do ano anterior ao atual
          </p>

          <div className="relative w-full">
            <div className="overflow-x-auto w-full rounded-[16px] border border-[#afafaf] border-solid">
              <table className="w-full min-w-[640px] border-collapse text-center">
                <thead>
                  <tr className="bg-[var(--cta-10)]">
                    <th className="py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)] border-r border-[#afafaf]">
                      Críterio
                    </th>
                    <th className="py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)] border-r border-[#afafaf]">
                      Declarado?
                    </th>
                    <th className="py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)]">
                      Ano das declarações?
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CRITERIA_ROWS.map((row) => (
                    <tr key={row.criterio}>
                      <td className="pt-[48px] pb-[20px] last:pb-[32px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] border-r border-[#afafaf]">
                        {row.criterio}
                      </td>
                      <td className="pt-[48px] pb-[20px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] border-r border-[#afafaf]">
                        {row.declarado}
                      </td>
                      <td className="pt-[48px] pb-[20px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)]">
                        {row.anos}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none h-[120px] -mt-[120px] relative z-10 w-full bg-gradient-to-b from-transparent to-[var(--superfice)]"
            />
          </div>
        </div>
      </section>

      {/* Seção: Ver dados do modelo voltados a */}
      <section className="flex flex-col gap-[40px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h4)] text-[var(--text-dark)]">
          Ver dados do modelo voltados a:
        </h2>

        <div className="flex flex-col gap-[32px] items-start w-full">
          {/* Área 1: Impacto ambiental e sustentabilidade */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Impacto ambiental e sustentabilidade"
              chips={[
                'Emissão de CO2 por prompt',
                'Consumo elétrico por prompt',
                'Consumo hídrico por prompt',
              ]}
              isOpen={openAreas.ambiental}
              onToggle={() => toggleArea('ambiental')}
              hasTopBorder={false}
            />

            {openAreas.ambiental && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                <PromptBarChartCard
                  title="Emissão de CO2 por prompt (gramas)"
                  yLabels={['2,4g', '2,2g', '2,0g', '1,8g', '1,6g', '1,4g', '1,2g', '1,0g']}
                  bars={[
                    { year: '2020' },
                    { year: '2021' },
                    { year: '2022' },
                    { year: '2023' },
                    { year: '2024', value: '1,32g', heightPx: 89 },
                    { year: '2025', value: '0,03g', heightPx: 4 },
                    { year: '2026' },
                  ]}
                />

                <PromptBarChartCard
                  title="Consumo elétrico por prompt (Watt hora)"
                  yLabels={['8Wh', '7Wh', '6Wh', '5Wh', '4Wh', '3Wh', '2Wh', '1Wh']}
                  bars={[
                    { year: '2020' },
                    { year: '2021' },
                    { year: '2022' },
                    { year: '2023' },
                    { year: '2024', value: '7,92Wh', heightPx: 256 },
                    { year: '2025', value: '0,24Wh', heightPx: 4 },
                    { year: '2026' },
                  ]}
                />

                <PromptBarChartCard
                  title="Consumo hídrico por prompt (mililitros)"
                  yLabels={['13,40ml', '11,60ml', '9,80ml', '8ml', '6,20ml', '4,40ml', '3,60ml', '1,80ml']}
                  bars={[
                    { year: '2020' },
                    { year: '2021' },
                    { year: '2022' },
                    { year: '2023' },
                    { year: '2024', value: '8,58ml', heightPx: 182 },
                    { year: '2025', value: '0,26ml', heightPx: 2 },
                    { year: '2026' },
                  ]}
                />

                {/* Donut: Média dos poluentes e gastos de todos os anos */}
                <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-[277px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Média dos poluentes e gastos de todos os anos
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/7e0593d5a5e4b431.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[45.47%_-1.47%_-1.47%_-1.33%]">
                            <img alt="" src="/assets/5bb2da4064db2a94.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%_14.99%_43.01%_-1.47%]">
                            <img alt="" src="/assets/b5ee63275884ba69.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[113px] text-[18.337px] text-center text-white top-[162.36px] whitespace-nowrap">
                          48.2%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[170.52px] text-[18.337px] text-center text-white top-[58.07px] whitespace-nowrap">
                          7.3%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[73.5px] text-[18.337px] text-[var(--text-dark)] text-center top-[25.36px] whitespace-nowrap">
                          44,5%
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-[21.333px] min-h-[60.718px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[var(--cta-70)] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Poluentes
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Energia
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#405fa4] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Água
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Donut: Reposição de água doce (2025) */}
                <div className="lg:col-span-2 lg:mx-auto lg:w-[651px] bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-full max-w-[319px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Reposição de água doce (2025)
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/6598443565a3f289.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/255e927ad93d69a2.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[55px] text-[#030024] text-[18.337px] text-center top-[32.36px] whitespace-nowrap">
                          22%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[160px] text-[18.337px] text-white text-center top-[139.36px] whitespace-nowrap">
                          78%
                        </p>
                      </div>

                      <div className="flex flex-col gap-[16px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#09006b] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Água reposta (29 bi L)
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Não reposta
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Área 2: Acesso e distribuição */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Acesso e distribuição"
              chips={['Gratuidade', 'Funcionalidade', 'Planos']}
              isOpen={openAreas.acesso}
              onToggle={() => toggleArea('acesso')}
            />

            {openAreas.acesso && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {ACESSO_QA.map((item, idx) => (
                  <GrandeNumero
                    key={idx}
                    labelFirst
                    legenda={item.q}
                    numero={item.a}
                    numeroClassName={item.highlight ? 'text-[#0c2400]' : undefined}
                    className="w-full min-h-[147px]"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Área 3: Recursos e infraestrutura */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Recursos e infraestrutura"
              chips={['Energia limpa', 'Data centers', 'Reposição hídrica']}
              isOpen={openAreas.recursos}
              onToggle={() => toggleArea('recursos')}
            />

            {openAreas.recursos && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                {/* Donut 1 */}
                <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[460px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-[277px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Consumo de energia dos data centers vs. setor
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/6598443565a3f289.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%_4.19%_59.6%_48.53%]">
                            <img alt="" src="/assets/3ca9cc7b25246893.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[63px] text-[#030024] text-[18.337px] text-center top-[156px] whitespace-nowrap">
                          83%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[141.5px] text-[18.337px] text-white text-center top-[26.36px] whitespace-nowrap">
                          17%
                        </p>
                      </div>

                      <div className="flex flex-col gap-[16px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#09006b] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Consumo Google
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Economia frente ao setor
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <CategoryBarChartCard
                  title="Crescimento de demanda elétrica e emissões (%)"
                  yLabels={['280%', '245%', '210%', '175%', '140%', '105%', '70%', '35%']}
                  bars={[
                    { label: 'Últ. ano (energia)', value: '+37%', heightPx: 37 },
                    { label: 'Emissões (2019+)', value: '+80%', heightPx: 79 },
                    { label: 'Energia (2019+)', value: '+250%', heightPx: 248 },
                  ]}
                />

                <CategoryBarChartCard
                  title="Reposição de água doce vs. meta 2030 (%)"
                  yLabels={['160%', '140%', '120%', '100%', '80%', '60%', '40%', '20%']}
                  bars={[
                    { label: '2025 (29 bi L)', value: '78%', heightPx: 136 },
                    { label: 'Meta 2030', value: '120%', heightPx: 209 },
                  ]}
                />

                {/* Donut 2 */}
                <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-full max-w-[351px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Emissões com energia limpa
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/6598443565a3f289.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%_0.59%_55.58%_48.53%]">
                            <img alt="" src="/assets/5f521aaf580c0ac4.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[57.5px] text-[#030024] text-[18.337px] text-center top-[152px] whitespace-nowrap">
                          80%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[147.5px] text-[18.337px] text-white text-center top-[30.36px] whitespace-nowrap">
                          20%
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-[21.333px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#09006b] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Emissões limpas
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Emissões normais
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Área 4: Dados e propriedade intelectual */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Dados e propriedade intelectual"
              chips={[
                'Treinamento ético?',
                'Utiliza webscraping?',
                'Utiliza suas conversas no treinamento?',
              ]}
              isOpen={openAreas.dados}
              onToggle={() => toggleArea('dados')}
            />

            {openAreas.dados && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {DADOS_QA.map((item, idx) => (
                  <GrandeNumero
                    key={idx}
                    labelFirst
                    legenda={item.q}
                    numero={item.a}
                    numeroClassName={item.highlight ? 'text-[#0c2400]' : undefined}
                    className="w-full min-h-[147px]"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Área 5: Resultados e desempenho */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Resultados e desempenho"
              chips={['Precisão', 'Alucinações', 'Mercado de trabalho']}
              isOpen={openAreas.resultados}
              onToggle={() => toggleArea('resultados')}
            />

            {openAreas.resultados && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                <CategoryBarChartCard
                  title="Taxa de acerto por complexidade do tema (%)"
                  yLabels={['120%', '105%', '90%', '75%', '60%', '45%', '30%', '15%']}
                  bars={[
                    { label: 'Simples / CDC', value: '85%', heightPx: 197 },
                    { label: 'Prevenção (saúde)', value: '54,7%', heightPx: 127 },
                    { label: 'Dir. técnicas (saúde)', value: '35,4%', heightPx: 82 },
                  ]}
                />

                <CategoryBarChartCard
                  title="Uso no mercado de trabalho — Jul/2026 (%)"
                  yLabels={['80%', '70%', '60%', '50%', '40%', '30%', '20%', '10%']}
                  bars={[
                    { label: 'Uso diário', value: '68%', heightPx: 236 },
                    { label: '~20% das tarefas', value: '50%', heightPx: 174 },
                    { label: 'Uso massivo (>75%)', value: '3%', heightPx: 10 },
                  ]}
                />

                {/* Donut 1: Precisão ao responder questões */}
                <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-[277px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Precisão ao responder questões
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/6598443565a3f289.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[18.37%_-1.47%_-1.47%_0.95%]">
                            <img alt="" src="/assets/aad503fbaf5d843d.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[74px] text-[#030024] text-[18.337px] text-center top-[23.85px] whitespace-nowrap">
                          45,3%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[150px] text-[18.337px] text-white text-center top-[132px] whitespace-nowrap">
                          54,7%
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-[21.333px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#09006b] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Acerto
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Erro / imprecisão
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Donut 2: Precisão geral do modelo */}
                <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                  <div className="flex flex-col gap-[24px] items-center w-[277px]" data-name="Gráfico pizza">
                    <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center w-full">
                      Precisão geral do modelo
                    </p>
                    <div className="flex flex-col gap-[16px] items-center w-full">
                      <div className="relative shrink-0 size-[204px]">
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%]">
                            <img alt="" src="/assets/7113725ca1bad764.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <div className="absolute left-0 size-[204px] top-0">
                          <div className="absolute inset-[-1.47%_-1.22%_51.52%_12.56%]">
                            <img alt="" src="/assets/a164115295033051.svg" className="block max-w-none size-full" />
                          </div>
                        </div>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[122.5px] text-[18.337px] text-white text-center top-[18.85px] whitespace-nowrap">
                          35,4%
                        </p>
                        <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[83.5px] text-[#030024] text-[18.337px] text-center top-[159.85px] whitespace-nowrap">
                          64,6%
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-[21.333px] items-center justify-center w-full">
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#09006b] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Acerto
                          </span>
                        </div>
                        <div className="flex gap-[8.205px] items-center justify-center">
                          <div className="bg-[#babbff] border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]" />
                          <span className="font-inter font-semibold text-[var(--cta-90)] text-[length:var(--size-small)] whitespace-nowrap">
                            Erro / imprecisão
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Área 6: Desenvolvimento e funcionamento */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="Desenvolvimento e funcionamento"
              chips={['Multimodalidade', 'Janela de contexto', 'Multi-agentes']}
              isOpen={openAreas.desenvolvimento}
              onToggle={() => toggleArea('desenvolvimento')}
            />

            {openAreas.desenvolvimento && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {DESENVOLVIMENTO_QA.map((item, idx) => (
                  <GrandeNumero
                    key={idx}
                    labelFirst
                    legenda={item.q}
                    numero={item.a}
                    numeroClassName={item.highlight ? 'text-[#0c2400]' : undefined}
                    className="w-full min-h-[147px]"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Área 7: ODS que se alinha */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              title="ODS que se alinha"
              chips={['ODS Ambientais', 'Infraestrutura', 'Parcerias (ONU)']}
              isOpen={openAreas.ods}
              onToggle={() => toggleArea('ods')}
            />

            {openAreas.ods && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[30px] gap-y-[24px] w-full">
                {ODS_ITEMS.map((ods) => (
                  <div
                    key={ods.num}
                    className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex gap-[16px] min-h-[164px] items-center px-[18px] py-[20px] rounded-[32px] w-full"
                  >
                    <div
                      style={{ backgroundColor: ods.bg }}
                      className="flex flex-col items-center justify-between px-[10px] py-[8px] rounded-[16px] shrink-0 size-[116px]"
                    >
                      <div className="flex font-inter font-bold gap-[6px] h-[24px] items-center text-white w-full">
                        <span className="text-[22px] whitespace-nowrap">{ods.num}</span>
                        <span className="flex-1 leading-[11px] text-[9px]">{ods.tag}</span>
                      </div>
                      <img
                        alt={ods.title}
                        src={ods.icon}
                        width={52}
                        height={52}
                        className="size-[52px] shrink-0 block"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-[6px] items-start min-w-0">
                      <h3 className="font-inter font-semibold leading-[21px] text-[#030024] text-[16px] w-full">
                        {ods.title}
                      </h3>
                      <p className="font-inter font-normal leading-[18px] text-[#030024d9] text-[13px] w-full">
                        {ods.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
