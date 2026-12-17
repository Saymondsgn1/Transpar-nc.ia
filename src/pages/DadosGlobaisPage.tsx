import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import type { EChartsCoreOption } from 'echarts/core';
import { Cta } from '../components/Cta';
import { EChart } from '../components/EChart';
import { GraficoPizza, type GraficoPizzaSlice } from '../components/GraficoPizza';
import { GrandeNumero } from '../components/GrandeNumero';
import { MapaDeCalor, type RegiaoKey } from '../components/MapaDeCalor';
import { StarRating } from '../components/StarRating';
import { useLanguage } from '../i18n/LanguageContext';

const YEARS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

const INVESTIMENTO_SERIES = {
  privado: [320, 480, 760, 690, 810, 1120, 1390, 1620],
  infra: [210, 310, 460, 580, 790, 1350, 1880, 2200],
  generativa: [18, 28, 52, 65, 145, 186, 260, 340],
};

const DONUT_META: { percent: number; color: string; legendBgClass: string; darkText?: boolean }[][] = [
  [
    { percent: 34, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 24, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
    { percent: 15, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
  ],
  [
    { percent: 42, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 21, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
    { percent: 10, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
  ],
  [
    { percent: 72, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 16, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 12, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
  ],
];

const CUSTOS_MODELOS = [
  { nome: 'Gemini', custoBi: 195, logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Google_Gemini_icon_2025.svg' },
  { nome: 'Copilot', custoBi: 140, logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Microsoft-copilot-2026-seeklogo.svg' },
  { nome: 'ChatGPT', custoBi: 110, logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/ChatGPT-Logo.svg' },
  { nome: 'Llama 3', custoBi: 58, logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo_%28cropped%29.svg' },
  { nome: 'Grok', custoBi: 49, logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Grok-icon.svg' },
  { nome: 'Claude', custoBi: 42, logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Claude_AI_symbol.svg' },
  { nome: 'Qwen', custoBi: 31, logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Qwen_logo.svg' },
  { nome: 'Mistral', custoBi: 18, logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Mistral_AI_logo_%282025%E2%80%93%29.svg' },
];

const INVESTIMENTOS_AMOUNTS_TRI = [11.5, 8.2, 6.6, 5.5, 4.1, 2.8, 2.2, 1.4, 0.49];
const MAX_INVESTIMENTO_TRI = 11.5;

const REGION_KEYS: RegiaoKey[] = ['all', 'na', 'eu', 'apac', 'latam'];

const GraficoDeSeta: React.FC = () => {
  const { t } = useLanguage();

  const option = useMemo<EChartsCoreOption>(() => {
    return {
      animation: true,
      animationDuration: 1500,
      animationEasing: 'cubicOut',
      grid: {
        left: 64,
        right: 18,
        top: 20,
        bottom: 34,
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#030024',
        borderColor: '#405fa4',
        borderWidth: 1,
        textStyle: {
          color: '#f3f6ff',
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
        },
        valueFormatter: (value: unknown) => t.dados.formatBillionsTooltip(value),
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: YEARS,
        axisLine: { lineStyle: { color: '#afafaf' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          margin: 12,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 2400,
        interval: 600,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: { color: 'rgba(175, 175, 175, 0.45)', type: 'dashed' },
        },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          formatter: (val: number) => t.dados.formatBillionsAxis(val),
        },
      },
      series: [
        {
          name: t.dados.investmentSeries.infra,
          type: 'line',
          smooth: 0.25,
          symbol: 'circle',
          symbolSize: 7,
          lineStyle: { color: '#ca7a1e', width: 3 },
          itemStyle: { color: '#ca7a1e' },
          data: INVESTIMENTO_SERIES.infra,
        },
        {
          name: t.dados.investmentSeries.privado,
          type: 'line',
          smooth: 0.25,
          symbol: 'circle',
          symbolSize: 7,
          lineStyle: { color: '#171874', width: 3 },
          itemStyle: { color: '#171874' },
          data: INVESTIMENTO_SERIES.privado,
        },
        {
          name: t.dados.investmentSeries.generativa,
          type: 'line',
          smooth: 0.25,
          symbol: 'circle',
          symbolSize: 7,
          lineStyle: { color: '#deb932', width: 3 },
          itemStyle: { color: '#deb932' },
          data: INVESTIMENTO_SERIES.generativa,
        },
      ],
    };
  }, [t]);

  return (
    <div className="w-full overflow-x-auto pb-2" data-name="Gráfico de seta">
      <div className="flex flex-col gap-[18.281px] items-start w-full min-w-[480px] max-w-[545px]">
        <div className="h-[315.346px] relative shrink-0 w-full">
          <EChart
            option={option}
            className="size-full"
            ariaLabel={t.dados.investmentChartAria}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 w-full">
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--cta-60)] shrink-0 size-[18.657px] rounded-[3px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              {t.dados.investmentSeries.privado}
            </p>
          </div>
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--orange-60)] shrink-0 size-[18.657px] rounded-[3px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              {t.dados.investmentSeries.infra}
            </p>
          </div>
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--yellow-20)] shrink-0 size-[18.657px] rounded-[3px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              {t.dados.investmentSeries.generativa}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GraficoDeBarra: React.FC = () => {
  const { t } = useLanguage();

  const option = useMemo<EChartsCoreOption>(() => {
    return {
      animation: true,
      animationDuration: 1400,
      animationEasing: 'cubicOut',
      grid: {
        left: 56,
        right: 12,
        top: 24,
        bottom: 30,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(9, 0, 107, 0.06)' } },
        backgroundColor: '#030024',
        borderColor: '#405fa4',
        borderWidth: 1,
        textStyle: {
          color: '#f3f6ff',
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          fontWeight: 600,
        },
        formatter: (params: unknown) => {
          const list = Array.isArray(params) ? params : [params];
          const first = list[0] as { name?: string; value?: number } | undefined;
          return t.dados.formatSpendingTooltip(first?.name ?? '', first?.value ?? 0);
        },
      },
      xAxis: {
        type: 'category',
        data: CUSTOS_MODELOS.map((m) => m.nome),
        axisLine: { lineStyle: { color: '#afafaf' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 11,
          margin: 10,
          interval: 0,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 220,
        interval: 55,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: { color: 'rgba(175, 175, 175, 0.45)', type: 'dashed' },
        },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          formatter: (val: number) => t.dados.formatSpendingAxis(val),
        },
      },
      series: [
        {
          type: 'bar',
          barWidth: 32,
          z: 3,
          data: CUSTOS_MODELOS.map((m) => m.custoBi),
          itemStyle: {
            color: '#09006b',
            borderRadius: [4, 4, 0, 0],
          },
          emphasis: {
            itemStyle: {
              color: '#405fa4',
              shadowBlur: 10,
              shadowColor: 'rgba(9, 0, 107, 0.25)',
            },
          },
          label: {
            show: true,
            position: 'top',
            distance: 5,
            color: '#030024',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 11,
            formatter: (params: { value?: number }) =>
              t.dados.formatSpendingBarLabel(params.value ?? 0),
          },
          animationDelay: (idx: number) => 140 + idx * 90,
        },
      ],
    };
  }, [t]);

  return (
    <div className="w-full overflow-x-auto pb-2" data-name="Gráfico de barra">
      <div className="w-full min-w-[480px] max-w-[555px] flex flex-col gap-2">
        <div className="h-[296px] w-full">
          <EChart
            option={option}
            className="size-full"
            ariaLabel={t.dados.spendingChartAria}
          />
        </div>

        <div className="grid grid-cols-8 pl-[56px] pr-[12px] items-center justify-items-center">
          {CUSTOS_MODELOS.map((item) => (
            <div
              key={item.nome}
              title={item.nome}
              className="size-[42px] rounded-[10px] bg-white p-1.5 shadow-xs flex items-center justify-center shrink-0"
            >
              <img
                alt={item.nome}
                src={item.logo}
                loading="lazy"
                className="max-h-full max-w-full object-contain block"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

type DadosGlobaisPageProps = {
  onNavigate?: (path: string) => void;
};

export const DadosGlobaisPage: React.FC<DadosGlobaisPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<RegiaoKey>('all');

  const graficosPizzaDados: { titulo: string; slices: GraficoPizzaSlice[] }[] = t.home.donuts.map(
    (donut, dIdx) => ({
      titulo: donut.titulo,
      slices: DONUT_META[dIdx].map((meta, sIdx) => ({
        ...meta,
        label: donut.slices[sIdx],
      })),
    })
  );

  return (
    <div className="flex flex-col w-full" data-name="Dados globais">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]">
        {/* Dados globais header + 6 KPIs */}
        <section className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[24px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h1 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              {t.dados.title}
            </h1>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              {t.dados.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
            {t.dados.kpis.map((kpi, idx) => (
              <GrandeNumero
                key={idx}
                labelFirst
                numero={kpi.numero}
                legenda={kpi.legenda}
                className="w-full"
              />
            ))}
          </div>
        </section>

        {/* Investimento — 2 colunas */}
        <section className="flex flex-col xl:flex-row gap-[24px] items-stretch justify-center w-full">
          <div className="bg-[var(--card)] drop-shadow-[0px_6.607px_3.304px_var(--elevation-1)] flex flex-col gap-[18.161px] items-start p-6 sm:p-[34.323px] rounded-[15.858px] shrink-0 w-full xl:w-[615.15px] max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-p)] text-[var(--text-dark)]">
              {t.dados.totalInvestmentsTitle}
            </h2>
            <GraficoDeSeta />
          </div>

          <div className="flex flex-1 flex-col gap-6 items-start justify-between min-w-0 text-[var(--text-dark)] w-full">
            <div className="flex flex-col gap-[24px] items-start w-full">
              <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
                {t.dados.investmentTitle}
              </h2>
              <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full flex flex-col gap-5 break-words">
                <p>{t.dados.investmentP1}</p>
                <p>{t.dados.investmentP2}</p>
              </div>
            </div>
            <div className="flex w-full justify-end">
              <Cta
                propriedade1="Preenchido (escuro)"
                booleano={false}
                texto={t.dados.ctaAllModels}
                className="font-bold [&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
                onClick={() => onNavigate?.('/modelos')}
              />
            </div>
          </div>
        </section>

        {/* Consumo hídrico dos maiores modelos (3 cards de Gráfico Pizza) */}
        <section className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              {t.dados.waterConsumptionTitle}
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              {t.dados.waterConsumptionIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] lg:gap-[40px] w-full justify-items-center">
            {graficosPizzaDados.map((grafico, idx) => (
              <div
                key={idx}
                className="bg-[var(--card)] drop-shadow-[0px_8.802px_4.401px_var(--elevation-1)] flex min-h-[428px] items-center justify-center p-[21.126px] rounded-[28.168px] w-full max-w-[409px]"
              >
                <GraficoPizza titulo={grafico.titulo} slices={grafico.slices} />
              </div>
            ))}
          </div>
        </section>

        {/* Consumo dos maiores modelos (Barras) — 2 colunas */}
        <section className="flex flex-col-reverse xl:flex-row gap-[24px] items-stretch justify-center w-full">
          <div className="flex flex-1 flex-col gap-6 items-start justify-between min-w-0 text-[var(--text-dark)] w-full">
            <div className="flex flex-col gap-[24px] items-start w-full">
              <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
                {t.dados.largestModelsTitle}
              </h2>
              <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full flex flex-col gap-5 break-words">
                <p>{t.dados.largestModelsP1}</p>
                <p>{t.dados.largestModelsP2}</p>
              </div>
            </div>
            <div className="flex w-full justify-end">
              <Cta
                propriedade1="Preenchido (escuro)"
                booleano={false}
                texto={t.dados.ctaAllModels}
                className="font-bold [&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
                onClick={() => onNavigate?.('/modelos')}
              />
            </div>
          </div>

          <div className="bg-[var(--card)] drop-shadow-[0px_6.607px_3.304px_var(--elevation-1)] flex flex-col gap-[18.161px] items-start p-6 sm:p-[34.323px] rounded-[15.858px] shrink-0 w-full xl:w-[615.15px] max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-p)] text-[var(--text-dark)]">
              {t.dados.spendingChartTitle}
            </h2>
            <GraficoDeBarra />
          </div>
        </section>

        {/* Mapa de calor */}
        <section className="flex flex-col gap-[48px] items-center w-full">
          <div className="flex flex-col gap-[33px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
              <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
                {t.dados.heatmapTitle}
              </h2>
              <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
                {t.dados.heatmapIntro}
              </p>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                className="border-[0.5px] border-[#030024] border-solid flex gap-[16px] items-center justify-center px-[12px] py-[8px] rounded-[8px] shrink-0 cursor-pointer hover:bg-[#030024]/5 transition-colors"
                data-name="Filtro"
              >
                <span className="font-inter font-semibold leading-normal text-[12px] text-[#030024] whitespace-nowrap">
                  {t.dados.regions[selectedRegion]}
                </span>
                <span className="relative shrink-0 size-[8px] inline-flex items-center justify-center">
                  <img
                    alt=""
                    src="/assets/64e1548f8e9dede4.svg"
                    width={8}
                    height={8}
                    className={`block size-[8px] transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {dropdownOpen && (
                <ul
                  role="listbox"
                  className="absolute left-0 top-[38px] z-20 min-w-[190px] bg-[var(--superfice)] border border-[#030024]/20 rounded-[8px] py-1 shadow-lg"
                >
                  {REGION_KEYS.map((key) => (
                    <li key={key}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selectedRegion === key}
                        onClick={() => {
                          setSelectedRegion(key);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 font-inter text-[12px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer"
                      >
                        {t.dados.regions[key]}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <MapaDeCalor selectedRegion={selectedRegion} />
        </section>

        {/* Investimentos globais */}
        <section className="flex flex-col gap-[48px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[length:var(--size-h6)] w-full">
              {t.dados.globalInvestmentsTitle}
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              {t.dados.globalInvestmentsIntro}
            </p>
          </div>

          <div className="flex flex-col gap-[18px] items-start w-full">
            {t.dados.globalInvestmentsBars.map((bar, idx) => {
              const pct = Math.max(4, (INVESTIMENTOS_AMOUNTS_TRI[idx] / MAX_INVESTIMENTO_TRI) * 100);
              return (
                <div
                  key={idx}
                  className="flex flex-wrap sm:flex-nowrap gap-3 sm:gap-[40px] items-center w-full"
                >
                  <div className="flex gap-[18px] h-[39px] items-center shrink-0 w-[160px] sm:w-[190px]">
                    <div className="bg-[var(--cta-70)] h-full rounded-[8px] shrink-0 w-[23px]" />
                    <p className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[22px] lg:text-[length:var(--size-h5)] whitespace-nowrap">
                      {bar.value}
                    </p>
                  </div>
                  <p className="font-inter font-medium leading-normal text-[var(--text-dark)] text-[22px] lg:text-[length:var(--size-h5)] w-[160px] sm:w-[220px] shrink-0 whitespace-nowrap">
                    {bar.label}
                  </p>
                  <div className="flex-1 min-w-[120px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.9,
                        delay: idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="bg-[var(--cta-70)] h-[39px]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <StarRating />
    </div>
  );
};
