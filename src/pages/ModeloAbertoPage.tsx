import React, { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { Cta } from '../components/Cta';
import { EChart } from '../components/EChart';
import { GraficoPizza } from '../components/GraficoPizza';
import { GrandeNumero } from '../components/GrandeNumero';
import {
  getModeloDetalhe,
  type CategoryBarDatum,
  type CountryCode,
  type DonutChartData,
  type OdsItem,
  type PromptBarDatum,
} from '../data/modelosDetalhes';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeModeloDetalhe } from '../i18n/dataTranslations';

type ModeloAbertoPageProps = {
  modelId?: string;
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

const AREA_ICONS: Record<AreaKey, React.ReactNode> = {
  ambiental: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <path
        d="M29 7C18 7 9 13.5 9 25.5C9 27 9.4 28.2 10 29C15.5 29 29 25 29 7Z"
        stroke="#030024"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 29C13 23 18 18 24 14" stroke="#030024" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  ),
  acesso: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="12" stroke="#030024" strokeWidth="2.8" />
      <ellipse cx="18" cy="18" rx="5.5" ry="12" stroke="#030024" strokeWidth="2.4" />
      <path d="M6.5 14.5H29.5M6.5 21.5H29.5" stroke="#030024" strokeWidth="2.4" />
    </svg>
  ),
  recursos: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <rect x="7" y="7" width="22" height="9" rx="2.5" stroke="#030024" strokeWidth="2.8" />
      <rect x="7" y="20" width="22" height="9" rx="2.5" stroke="#030024" strokeWidth="2.8" />
      <circle cx="12" cy="11.5" r="1.4" fill="#030024" />
      <circle cx="12" cy="24.5" r="1.4" fill="#030024" />
      <path d="M17 11.5H24M17 24.5H24" stroke="#030024" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  ),
  dados: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <ellipse cx="18" cy="10" rx="10.5" ry="4" stroke="#030024" strokeWidth="2.8" />
      <path d="M7.5 10V26C7.5 28.2 12.2 30 18 30C23.8 30 28.5 28.2 28.5 26V10" stroke="#030024" strokeWidth="2.8" />
      <path d="M7.5 18C7.5 20.2 12.2 22 18 22C23.8 22 28.5 20.2 28.5 18" stroke="#030024" strokeWidth="2.6" />
    </svg>
  ),
  resultados: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <path d="M8 28V19M15 28V13M22 28V16M29 28V9" stroke="#030024" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M6 29H31" stroke="#030024" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  ),
  desenvolvimento: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <path d="M13 12L7 18L13 24M23 12L29 18L23 24M20.5 9L15.5 27" stroke="#030024" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ods: (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="11.5" stroke="#030024" strokeWidth="2.8" />
      <circle cx="18" cy="18" r="5" stroke="#030024" strokeWidth="2.6" />
      <path d="M18 6.5V13M18 23V29.5M6.5 18H13M23 18H29.5" stroke="#030024" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  ),
};

const CountryFlag: React.FC<{ code: CountryCode; pais: string }> = ({ code, pais }) => {
  const { t } = useLanguage();
  const flagLabel = t.modeloAberto.flagAlt(pais);

  if (code === 'BR') {
    return (
      <img
        alt={flagLabel}
        src="/assets/602b9911f9b0e71e.svg"
        width={30}
        height={30}
        className="size-[30px] shrink-0 block"
      />
    );
  }

  if (code === 'FR') {
    return (
      <svg viewBox="0 0 30 30" width="30" height="30" className="size-[30px] shrink-0 block rounded-full" role="img" aria-label={flagLabel}>
        <clipPath id="flag-fr"><circle cx="15" cy="15" r="15" /></clipPath>
        <g clipPath="url(#flag-fr)">
          <rect x="0" y="0" width="10" height="30" fill="#002395" />
          <rect x="10" y="0" width="10" height="30" fill="#FFFFFF" />
          <rect x="20" y="0" width="10" height="30" fill="#ED2939" />
        </g>
        <circle cx="15" cy="15" r="14.5" stroke="#afafaf" strokeWidth="0.8" fill="none" />
      </svg>
    );
  }

  if (code === 'CN') {
    return (
      <svg viewBox="0 0 30 30" width="30" height="30" className="size-[30px] shrink-0 block rounded-full" role="img" aria-label={flagLabel}>
        <circle cx="15" cy="15" r="15" fill="#DE2910" />
        <polygon points="10,7 11.4,11.2 15.8,11.2 12.2,13.7 13.6,17.8 10,15.2 6.4,17.8 7.8,13.7 4.2,11.2 8.6,11.2" fill="#FFDE00" />
      </svg>
    );
  }

  if (code === 'CA') {
    return (
      <svg viewBox="0 0 30 30" width="30" height="30" className="size-[30px] shrink-0 block rounded-full" role="img" aria-label={flagLabel}>
        <clipPath id="flag-ca"><circle cx="15" cy="15" r="15" /></clipPath>
        <g clipPath="url(#flag-ca)">
          <rect x="0" y="0" width="8" height="30" fill="#D80621" />
          <rect x="8" y="0" width="14" height="30" fill="#FFFFFF" />
          <rect x="22" y="0" width="8" height="30" fill="#D80621" />
          <path d="M15 8L16.3 12L19.5 11.2L17.8 14.5L20 16L16.5 16.5L16.8 18.8L15 17.8L13.2 18.8L13.5 16.5L10 16L12.2 14.5L10.5 11.2L13.7 12L15 8Z" fill="#D80621" />
        </g>
        <circle cx="15" cy="15" r="14.5" stroke="#afafaf" strokeWidth="0.8" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 30 30" width="30" height="30" className="size-[30px] shrink-0 block rounded-full" role="img" aria-label={flagLabel}>
      <clipPath id="flag-us"><circle cx="15" cy="15" r="15" /></clipPath>
      <g clipPath="url(#flag-us)">
        <rect width="30" height="30" fill="#FFFFFF" />
        <rect y="0" width="30" height="3" fill="#B22234" />
        <rect y="6" width="30" height="3" fill="#B22234" />
        <rect y="12" width="30" height="3" fill="#B22234" />
        <rect y="18" width="30" height="3" fill="#B22234" />
        <rect y="24" width="30" height="3" fill="#B22234" />
        <rect width="15" height="15" fill="#3C3B6E" />
        <circle cx="4.5" cy="4.5" r="1" fill="#FFFFFF" />
        <circle cx="9.5" cy="4.5" r="1" fill="#FFFFFF" />
        <circle cx="7" cy="7.5" r="1" fill="#FFFFFF" />
        <circle cx="4.5" cy="10.5" r="1" fill="#FFFFFF" />
        <circle cx="9.5" cy="10.5" r="1" fill="#FFFFFF" />
      </g>
      <circle cx="15" cy="15" r="14.5" stroke="#afafaf" strokeWidth="0.8" fill="none" />
    </svg>
  );
};

const OdsBadgeIcon: React.FC<{ ods: OdsItem }> = ({ ods }) => {
  if (ods.icon) {
    return (
      <img
        alt={ods.title}
        src={ods.icon}
        width={52}
        height={52}
        className="size-[52px] shrink-0 block"
      />
    );
  }

  if (ods.num === '3') {
    return (
      <svg viewBox="0 0 52 52" width="52" height="52" fill="none" className="size-[52px] shrink-0 block" aria-hidden="true">
        <path d="M8 28H16L21 15L28 36L33 24H44" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (ods.num === '4') {
    return (
      <svg viewBox="0 0 52 52" width="52" height="52" fill="none" className="size-[52px] shrink-0 block" aria-hidden="true">
        <path d="M10 14C15 14 22 15.5 26 19C30 15.5 37 14 42 14V37C37 37 30 38.5 26 42C22 38.5 15 37 10 37V14Z" stroke="white" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M26 19V42" stroke="white" strokeWidth="3" />
      </svg>
    );
  }
  if (ods.num === '8') {
    return (
      <svg viewBox="0 0 52 52" width="52" height="52" fill="none" className="size-[52px] shrink-0 block" aria-hidden="true">
        <path d="M12 38V28M22 38V22M32 38V16M40 12L28 24" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M33 12H40V19" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (ods.num === '10') {
    return (
      <svg viewBox="0 0 52 52" width="52" height="52" fill="none" className="size-[52px] shrink-0 block" aria-hidden="true">
        <circle cx="26" cy="26" r="15" stroke="white" strokeWidth="3.2" />
        <path d="M18 22H34M18 30H34" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 52 52" width="52" height="52" fill="none" className="size-[52px] shrink-0 block" aria-hidden="true">
      <path d="M26 10V40M14 40H38M12 18H40" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M12 18L8 29C10 31 14 31 16 29L12 18ZM40 18L36 29C38 31 42 31 44 29L40 18Z" stroke="white" strokeWidth="2.8" strokeLinejoin="round" />
    </svg>
  );
};

type AccordionHeaderProps = {
  areaKey: AreaKey;
  title: string;
  chips: string[];
  isOpen: boolean;
  onToggle: () => void;
  hasTopBorder?: boolean;
};

const AccordionHeader: React.FC<AccordionHeaderProps> = ({
  areaKey,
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
        <div className="bg-[var(--card)] border border-[var(--cta-20)] rounded-full shrink-0 size-[56px] sm:size-[73px] flex items-center justify-center">
          {AREA_ICONS[areaKey]}
        </div>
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

function parseMetricNumber(raw?: string): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^0-9,.-]/g, '').replace(',', '.');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : null;
}

function extractMetricUnit(label: string): string {
  return label.replace(/[0-9,.\s+-]/g, '');
}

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
  const { t } = useLanguage();
  const option = useMemo<EChartsCoreOption>(() => {
    const maxVal = parseMetricNumber(yLabels[0]) ?? 10;
    const unit = extractMetricUnit(yLabels[0] ?? '');

    const dataPoints = bars.map((bar) => {
      const numeric = parseMetricNumber(bar.value);
      return {
        value: bar.heightPx !== undefined && numeric !== null ? numeric : null,
        rawLabel: bar.value ?? t.modeloAberto.notDeclared,
      };
    });

    const missingMarks = bars
      .map((bar, idx) =>
        bar.heightPx === undefined
          ? {
              name: t.modeloAberto.dataNotDeclared,
              coord: [idx, maxVal * 0.08],
              symbol: 'image:///assets/73825edaaab3aaf8.svg',
              symbolSize: [30, 30],
            }
          : null
      )
      .filter((item): item is NonNullable<typeof item> => item !== null);

    return {
      animation: true,
      animationDuration: 1400,
      animationEasing: 'cubicOut',
      grid: {
        left: 62,
        right: 18,
        top: 28,
        bottom: 36,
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
          const first = list[0] as { name?: string; data?: { rawLabel?: string } } | undefined;
          const year = first?.name ?? '';
          const label = first?.data?.rawLabel ?? t.modeloAberto.notDeclared;
          return `${year}: <b>${label}</b>`;
        },
      },
      xAxis: {
        type: 'category',
        data: bars.map((b) => b.year),
        axisLine: { lineStyle: { color: '#afafaf' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 14,
          margin: 14,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: maxVal,
        splitNumber: 5,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: { color: 'rgba(175, 175, 175, 0.45)', type: 'dashed' },
        },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          formatter: (val: number) => {
            const formatted =
              val < 1 && val > 0
                ? val.toFixed(2).replace('.', ',')
                : Number.isInteger(val)
                  ? String(val)
                  : val.toFixed(1).replace('.', ',');
            return `${formatted}${unit}`;
          },
        },
      },
      series: [
        {
          type: 'bar',
          barWidth: 35,
          z: 3,
          data: dataPoints,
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
            distance: 6,
            color: '#030024',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 14,
            formatter: (params: { data?: { rawLabel?: string } }) =>
              params.data?.rawLabel ?? '',
          },
          animationDelay: (idx: number) => 160 + idx * 110,
          markPoint: {
            silent: false,
            animation: true,
            animationDelay: 250,
            label: { show: false },
            data: missingMarks,
            tooltip: {
              trigger: 'item',
              formatter: t.modeloAberto.dataNotDeclared,
            },
          },
        },
      ],
    };
  }, [bars, t.modeloAberto.dataNotDeclared, t.modeloAberto.notDeclared, yLabels]);

  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[10px] min-h-[460px] items-center justify-center p-5 sm:p-[24px] rounded-[32px] w-full">
      <div className="flex items-center py-[10px] w-full">
        <h3 className="font-inter font-bold leading-normal text-[20px] sm:text-[length:var(--size-h6)] text-[#030024] text-left">
          {title}
        </h3>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="h-[343px] w-full min-w-[520px] max-w-[583px] mx-auto" data-name="Gráfico de barra">
          <EChart
            option={option}
            className="size-full"
            ariaLabel={t.modeloAberto.barChartAria(title)}
          />
        </div>
      </div>
    </div>
  );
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
  const { t } = useLanguage();
  const option = useMemo<EChartsCoreOption>(() => {
    const maxVal = parseMetricNumber(yLabels[0]) ?? 100;
    const unit = extractMetricUnit(yLabels[0] ?? '%');

    return {
      animation: true,
      animationDuration: 1400,
      animationEasing: 'cubicOut',
      grid: {
        left: 62,
        right: 18,
        top: 28,
        bottom: 36,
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
          const first = list[0] as { name?: string; data?: { rawLabel?: string } } | undefined;
          return `${first?.name ?? ''}: <b>${first?.data?.rawLabel ?? ''}</b>`;
        },
      },
      xAxis: {
        type: 'category',
        data: bars.map((b) => b.label),
        axisLine: { lineStyle: { color: '#afafaf' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 14,
          margin: 14,
          interval: 0,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: maxVal,
        splitNumber: 5,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: { color: 'rgba(175, 175, 175, 0.45)', type: 'dashed' },
        },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          formatter: (val: number) => `${val}${unit}`,
        },
      },
      series: [
        {
          type: 'bar',
          barWidth: 35,
          z: 3,
          data: bars.map((bar) => ({
            value: parseMetricNumber(bar.value) ?? 0,
            rawLabel: bar.value,
          })),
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
            distance: 6,
            color: '#030024',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 14,
            formatter: (params: { data?: { rawLabel?: string } }) =>
              params.data?.rawLabel ?? '',
          },
          animationDelay: (idx: number) => 160 + idx * 150,
        },
      ],
    };
  }, [bars, yLabels]);

  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[10px] min-h-[460px] items-center justify-center p-5 sm:p-[24px] rounded-[32px] w-full">
      <div className="flex items-start py-[10px] w-full">
        <h3 className="font-inter font-bold leading-normal text-[20px] sm:text-[length:var(--size-h6)] text-[#030024] text-left">
          {title}
        </h3>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="h-[343px] w-full min-w-[520px] max-w-[583px] mx-auto" data-name="Gráfico de barra">
          <EChart
            option={option}
            className="size-full"
            ariaLabel={t.modeloAberto.barChartAria(title)}
          />
        </div>
      </div>
    </div>
  );
};

const DonutCard: React.FC<{ donut: DonutChartData; fullSpan?: boolean }> = ({
  donut,
  fullSpan = false,
}) => (
  <div
    className={`${
      fullSpan ? 'lg:col-span-2 lg:mx-auto lg:w-[651px] ' : ''
    }bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full`}
  >
    <GraficoPizza
      titulo={donut.title}
      slices={donut.slices}
      className="max-w-[350px] [&_p:first-child]:whitespace-normal"
    />
  </div>
);

export const ModeloAbertoPage: React.FC<ModeloAbertoPageProps> = ({
  modelId = 'gemini',
  onNavigate,
}) => {
  const { locale, t } = useLanguage();
  const modelo = useMemo(
    () => localizeModeloDetalhe(getModeloDetalhe(modelId), locale),
    [modelId, locale]
  );
  const progressPercent = Math.min(
    100,
    Math.max(0, (modelo.metricasDeclaradas / modelo.metricasTotal) * 100)
  );

  const [showAllMetrics, setShowAllMetrics] = useState(false);

  const [openAreas, setOpenAreas] = useState<Record<AreaKey, boolean>>({
    ambiental: true,
    acesso: true,
    recursos: true,
    dados: true,
    resultados: true,
    desenvolvimento: true,
    ods: true,
  });

  const visibleCriterios = showAllMetrics
    ? modelo.criterios
    : modelo.criterios.slice(0, 5);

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
            <div className="bg-white border border-[#afafaf] border-solid rounded-[12px] shrink-0 size-[80px] sm:size-[100px] flex items-center justify-center p-3 overflow-hidden">
              <img
                alt={modelo.logoAlt}
                src={modelo.logo}
                className="max-h-full max-w-full object-contain block"
              />
            </div>
            <div className="flex flex-col gap-[8px] items-start justify-center">
              <div className="flex gap-[16px] sm:gap-[24px] items-center flex-wrap">
                <h1 className="font-inter font-bold leading-normal text-[28px] sm:text-[length:var(--size-h5)] text-[#030024] whitespace-nowrap">
                  {modelo.nome}
                </h1>
                <span
                  className="border-[1.5px] border-[var(--cta-70)] border-solid inline-flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-70)] whitespace-nowrap"
                  data-name="Chip - área"
                >
                  {modelo.setor}
                </span>
              </div>
              <p className="font-inter font-semibold leading-normal text-[#afafaf] text-[length:var(--size-p)] whitespace-nowrap">
                {modelo.empresa}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[8px] items-start md:items-end justify-center">
            <div className="flex gap-[13px] items-center text-[length:var(--size-small)] whitespace-nowrap">
              <span className="font-inter font-normal text-[#afafaf]">
                {t.modeloAberto.launchDate}
              </span>
              <span className="font-inter font-bold text-[var(--text-dark)]">
                {modelo.dataLancamento}
              </span>
            </div>
            <div className="flex gap-[12px] items-center">
              <span className="font-inter font-normal text-[#afafaf] text-[length:var(--size-small)] whitespace-nowrap">
                {t.modeloAberto.countryOfOrigin}
              </span>
              <div className="flex gap-[8px] items-center">
                <span className="font-inter font-bold text-[var(--text-dark)] text-[length:var(--size-small)] whitespace-nowrap">
                  {modelo.pais}
                </span>
                <CountryFlag code={modelo.paisCode} pais={modelo.pais} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[24px] items-start w-full">
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
            {modelo.descricaoLonga}
          </p>
          <Cta
            propriedade1="Preenchido (escuro)"
            texto={t.modeloAberto.compareThisModel}
            className="[&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
            onClick={() => onNavigate(`/comparar?modelo=${modelo.id}`)}
          />
        </div>
      </section>

      {/* 3 KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
        {modelo.kpis.map((kpi, idx) => (
          <GrandeNumero
            key={idx}
            labelFirst
            legenda={kpi.legenda}
            numero={kpi.numero}
            className="w-full"
          />
        ))}
      </section>

      {/* Barra de transparência e Tabela de critérios */}
      <section className="flex flex-col gap-[32px] items-start w-full">
        <div className="flex flex-col gap-[12px] items-start w-full" data-name="Barra de progresso">
          <p className="font-inter font-semibold leading-normal text-[length:var(--size-small)] text-[var(--text-dark)]">
            <span>{t.modeloAberto.thisModelIs}</span>
            <span className={modelo.transparenciaCorClass}>{modelo.transparenciaTexto}</span>
          </p>
          <div
            role="progressbar"
            aria-valuenow={modelo.metricasDeclaradas}
            aria-valuemin={0}
            aria-valuemax={modelo.metricasTotal}
            aria-label={t.modeloAberto.metricsOf(modelo.metricasDeclaradas, modelo.metricasTotal)}
            className="h-[16px] w-full relative overflow-hidden rounded-full bg-[#afafaf]/40"
          >
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full rounded-full bg-[var(--cta-40)] transition-all duration-500"
            />
          </div>
          <div className="flex items-center justify-end w-full">
            <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
              {t.modeloAberto.metricsCount(modelo.metricasDeclaradas, modelo.metricasTotal)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-[16px] items-end w-full">
          <p className="font-inter font-normal leading-normal text-[#afafaf] text-[16px] lg:text-[length:var(--size-p)] text-left sm:text-right w-full">
            {t.modeloAberto.criteriaFootnote}
          </p>

          <div className="relative w-full">
            <div className="overflow-x-auto w-full rounded-[16px] border border-[#afafaf] border-solid">
              <table className="w-full min-w-[640px] table-fixed border-collapse text-center">
                <thead>
                  <tr className="bg-[var(--cta-10)]">
                    <th className="w-1/3 py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
                      {t.modeloAberto.colCriterion}
                    </th>
                    <th className="w-1/3 py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
                      {t.modeloAberto.colDeclared}
                    </th>
                    <th className="w-1/3 py-[16px] px-4 font-inter font-bold text-[22px] lg:text-[length:var(--size-h5)] text-[var(--text-dark)] text-center align-middle">
                      {t.modeloAberto.colYears}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleCriterios.map((row, idx) => (
                    <tr key={idx} className="border-t border-[#afafaf]/40">
                      <td className="py-[22px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
                        {row.criterio}
                      </td>
                      <td className="py-[22px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
                        {row.declarado}
                      </td>
                      <td className="py-[22px] px-4 font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] text-center align-middle">
                        {row.anos}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {!showAllMetrics && (
              <div
                aria-hidden="true"
                className="pointer-events-none h-[90px] -mt-[90px] relative z-10 w-full bg-gradient-to-b from-transparent to-[var(--superfice)]"
              />
            )}
          </div>

          {modelo.criterios.length > 5 && (
            <div className="flex justify-center w-full pt-1">
              <button
                type="button"
                onClick={() => setShowAllMetrics((prev) => !prev)}
                aria-expanded={showAllMetrics}
                className="inline-flex items-center gap-[8px] font-inter font-bold text-[length:var(--size-small)] text-[var(--cta-70)] cursor-pointer hover:opacity-80 transition-opacity"
              >
                <span>
                  {showAllMetrics
                    ? t.modeloAberto.showLess
                    : t.modeloAberto.showMore(modelo.criterios.length - 5)}
                </span>
                <img
                  alt=""
                  src="/assets/7c70e5eb943ed2f2.svg"
                  width={16}
                  height={16}
                  className={`block size-[16px] transition-transform duration-200 ${
                    showAllMetrics ? '' : 'rotate-180'
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Seção: Ver dados do modelo voltados a */}
      <section className="flex flex-col gap-[40px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h4)] text-[var(--text-dark)]">
          {t.modeloAberto.viewDataSectionTitle}
        </h2>

        <div className="flex flex-col gap-[32px] items-start w-full">
          {/* Área 1: Impacto ambiental e sustentabilidade */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              areaKey="ambiental"
              title={t.modeloAberto.areas.ambiental.title}
              chips={t.modeloAberto.areas.ambiental.chips}
              isOpen={openAreas.ambiental}
              onToggle={() => toggleArea('ambiental')}
              hasTopBorder={false}
            />

            {openAreas.ambiental && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                {modelo.ambiental.promptCharts.map((chart, cIdx) => (
                  <PromptBarChartCard
                    key={cIdx}
                    title={chart.title}
                    yLabels={chart.yLabels}
                    bars={chart.bars}
                  />
                ))}
                <DonutCard donut={modelo.ambiental.donuts[0]} />
                <DonutCard donut={modelo.ambiental.donuts[1]} fullSpan />
              </div>
            )}
          </div>

          {/* Área 2: Acesso e distribuição */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              areaKey="acesso"
              title={t.modeloAberto.areas.acesso.title}
              chips={t.modeloAberto.areas.acesso.chips}
              isOpen={openAreas.acesso}
              onToggle={() => toggleArea('acesso')}
            />

            {openAreas.acesso && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {modelo.acesso.qa.map((item, idx) => (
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
              areaKey="recursos"
              title={t.modeloAberto.areas.recursos.title}
              chips={t.modeloAberto.areas.recursos.chips}
              isOpen={openAreas.recursos}
              onToggle={() => toggleArea('recursos')}
            />

            {openAreas.recursos && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                <DonutCard donut={modelo.recursos.donut1} />
                <CategoryBarChartCard
                  title={modelo.recursos.bar1.title}
                  yLabels={modelo.recursos.bar1.yLabels}
                  bars={modelo.recursos.bar1.bars}
                />
                <CategoryBarChartCard
                  title={modelo.recursos.bar2.title}
                  yLabels={modelo.recursos.bar2.yLabels}
                  bars={modelo.recursos.bar2.bars}
                />
                <DonutCard donut={modelo.recursos.donut2} />
              </div>
            )}
          </div>

          {/* Área 4: Dados e propriedade intelectual */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              areaKey="dados"
              title={t.modeloAberto.areas.dados.title}
              chips={t.modeloAberto.areas.dados.chips}
              isOpen={openAreas.dados}
              onToggle={() => toggleArea('dados')}
            />

            {openAreas.dados && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {modelo.dados.qa.map((item, idx) => (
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
              areaKey="resultados"
              title={t.modeloAberto.areas.resultados.title}
              chips={t.modeloAberto.areas.resultados.chips}
              isOpen={openAreas.resultados}
              onToggle={() => toggleArea('resultados')}
            />

            {openAreas.resultados && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                <CategoryBarChartCard
                  title={modelo.resultados.bar1.title}
                  yLabels={modelo.resultados.bar1.yLabels}
                  bars={modelo.resultados.bar1.bars}
                />
                <CategoryBarChartCard
                  title={modelo.resultados.bar2.title}
                  yLabels={modelo.resultados.bar2.yLabels}
                  bars={modelo.resultados.bar2.bars}
                />
                <DonutCard donut={modelo.resultados.donut1} />
                <DonutCard donut={modelo.resultados.donut2} />
              </div>
            )}
          </div>

          {/* Área 6: Desenvolvimento e funcionamento */}
          <div className="flex flex-col gap-[32px] w-full">
            <AccordionHeader
              areaKey="desenvolvimento"
              title={t.modeloAberto.areas.desenvolvimento.title}
              chips={t.modeloAberto.areas.desenvolvimento.chips}
              isOpen={openAreas.desenvolvimento}
              onToggle={() => toggleArea('desenvolvimento')}
            />

            {openAreas.desenvolvimento && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px] w-full">
                {modelo.desenvolvimento.qa.map((item, idx) => (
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
              areaKey="ods"
              title={t.modeloAberto.areas.ods.title}
              chips={modelo.ods.chips}
              isOpen={openAreas.ods}
              onToggle={() => toggleArea('ods')}
            />

            {openAreas.ods && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[30px] gap-y-[24px] w-full">
                {modelo.ods.items.map((ods) => (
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
                      <OdsBadgeIcon ods={ods} />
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
