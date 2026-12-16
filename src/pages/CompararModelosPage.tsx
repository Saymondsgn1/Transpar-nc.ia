import React, { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { EChart } from '../components/EChart';
import { GraficoPizza } from '../components/GraficoPizza';
import { MODELOS_CATALOGO } from '../data/modelos';
import {
  getModeloDetalhe,
  type ModeloDetalhe,
  type QAItem,
} from '../data/modelosDetalhes';

const LEFT_COLOR = '#09006b';
const RIGHT_COLOR = '#ca7a1e';

type CompareAreaKey =
  | 'ambiental'
  | 'acesso'
  | 'recursos'
  | 'dados'
  | 'resultados'
  | 'desenvolvimento'
  | 'ods';

const AREA_ICONS: Record<CompareAreaKey, React.ReactNode> = {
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

const COMPARISON_AREAS: { key: CompareAreaKey; title: string; chips: string[] }[] = [
  {
    key: 'ambiental',
    title: 'Impacto ambiental e sustentabilidade',
    chips: ['Emissão de CO₂ por prompt', 'Consumo elétrico', 'Consumo hídrico'],
  },
  {
    key: 'acesso',
    title: 'Acesso e distribuição',
    chips: ['Gratuidade', 'Funcionalidade', 'Planos'],
  },
  {
    key: 'recursos',
    title: 'Recursos e infraestrutura',
    chips: ['Energia limpa', 'Data centers', 'Reposição hídrica'],
  },
  {
    key: 'dados',
    title: 'Dados e propriedade intelectual',
    chips: ['Treinamento ético?', 'Webscraping', 'Conversas no treino'],
  },
  {
    key: 'resultados',
    title: 'Resultados e desempenho',
    chips: ['Precisão', 'Alucinações', 'Mercado de trabalho'],
  },
  {
    key: 'desenvolvimento',
    title: 'Desenvolvimento e funcionamento',
    chips: ['Multimodalidade', 'Janela de contexto', 'Multi-agentes'],
  },
  {
    key: 'ods',
    title: 'ODS que se alinha',
    chips: ['ODS Sociais', 'ODS Ambientais', 'Parcerias (ONU)'],
  },
];

function parseMetricNumber(raw?: string): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^0-9,.-]/g, '').replace(',', '.');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : null;
}

function extractMetricUnit(label: string): string {
  return label.replace(/[0-9,.\s+-]/g, '');
}

type ModelSelectorProps = {
  selectedId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  accentColor: string;
};

const ModelSelector: React.FC<ModelSelectorProps> = ({
  selectedId,
  onChange,
  ariaLabel,
  accentColor,
}) => {
  const [open, setOpen] = useState(false);
  const current = MODELOS_CATALOGO.find((m) => m.id === selectedId) ?? MODELOS_CATALOGO[0];

  return (
    <div className="relative z-20">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className="border-[0.5px] border-[#030024] border-solid flex items-center justify-between gap-2 px-[17px] py-[8px] rounded-[8px] w-[225px] cursor-pointer hover:bg-[#030024]/5 transition-colors bg-transparent"
        data-name="Seleção de modelo"
      >
        <span className="flex items-center gap-2 min-w-0">
          <span
            style={{ backgroundColor: accentColor }}
            className="size-3 rounded-full shrink-0 inline-block"
          />
          <span className="font-inter font-semibold leading-normal text-[length:var(--size-p)] text-[#030024] truncate">
            {current.nome}
          </span>
        </span>
        <span className="relative shrink-0 size-[8px] inline-flex items-center justify-center">
          <img
            alt=""
            src="/assets/64e1548f8e9dede4.svg"
            width={8}
            height={8}
            className={`block size-[8px] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-[46px] z-30 w-[225px] max-h-[280px] overflow-y-auto bg-[var(--superfice)] border border-[#030024]/20 rounded-[8px] py-1 shadow-lg"
        >
          {MODELOS_CATALOGO.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                role="option"
                aria-selected={selectedId === option.id}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 font-inter font-medium text-[15px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer flex items-center gap-2.5 ${
                  selectedId === option.id ? 'bg-[var(--card)] font-bold' : ''
                }`}
              >
                <img
                  alt=""
                  src={option.logo}
                  className="size-5 object-contain shrink-0"
                />
                <span className="truncate">{option.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

type GroupedBarChartCardProps = {
  title: string;
  categories: string[];
  leftName: string;
  rightName: string;
  leftValues: (number | null)[];
  rightValues: (number | null)[];
  leftRawLabels: string[];
  rightRawLabels: string[];
  unit: string;
};

const GroupedBarChartCard: React.FC<GroupedBarChartCardProps> = ({
  title,
  categories,
  leftName,
  rightName,
  leftValues,
  rightValues,
  leftRawLabels,
  rightRawLabels,
  unit,
}) => {
  const option = useMemo<EChartsCoreOption>(() => {
    const numericAll = [...leftValues, ...rightValues].filter(
      (v): v is number => v !== null && Number.isFinite(v)
    );
    const maxData = numericAll.length > 0 ? Math.max(...numericAll) : 10;
    const axisMax = maxData <= 1 ? Number((maxData * 1.25).toFixed(2)) : Math.ceil(maxData * 1.2);

    return {
      animation: true,
      animationDuration: 1200,
      animationEasing: 'cubicOut',
      grid: {
        left: 60,
        right: 16,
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
        },
        formatter: (params: unknown) => {
          const items = Array.isArray(params) ? params : [params];
          const first = items[0] as { name?: string; dataIndex?: number } | undefined;
          const idx = first?.dataIndex ?? 0;
          const cat = first?.name ?? '';
          return [
            `<div style="font-weight:700;margin-bottom:4px;">${cat}</div>`,
            `<div style="display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${LEFT_COLOR};"></span>${leftName}: <b>${leftRawLabels[idx] ?? 'Não declarado'}</b></div>`,
            `<div style="display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${RIGHT_COLOR};"></span>${rightName}: <b>${rightRawLabels[idx] ?? 'Não declarado'}</b></div>`,
          ].join('');
        },
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: { lineStyle: { color: '#afafaf' } },
        axisTick: { show: false },
        axisLabel: {
          color: '#afafaf',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          margin: 12,
          interval: 0,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: axisMax,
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
          fontSize: 12,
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
          name: leftName,
          type: 'bar',
          barMaxWidth: 24,
          barGap: '20%',
          z: 3,
          data: leftValues,
          itemStyle: { color: LEFT_COLOR, borderRadius: [4, 4, 0, 0] },
          emphasis: { itemStyle: { shadowBlur: 8, shadowColor: 'rgba(9,0,107,0.3)' } },
          animationDelay: (idx: number) => 120 + idx * 70,
        },
        {
          name: rightName,
          type: 'bar',
          barMaxWidth: 24,
          z: 3,
          data: rightValues,
          itemStyle: { color: RIGHT_COLOR, borderRadius: [4, 4, 0, 0] },
          emphasis: { itemStyle: { shadowBlur: 8, shadowColor: 'rgba(202,122,30,0.3)' } },
          animationDelay: (idx: number) => 200 + idx * 70,
        },
      ],
    };
  }, [categories, leftName, leftRawLabels, leftValues, rightName, rightRawLabels, rightValues, unit]);

  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[12px] items-start justify-between p-5 sm:p-[24px] rounded-[32px] w-full min-h-[420px]">
      <div className="flex flex-col gap-2 w-full">
        <h3 className="font-inter font-bold leading-normal text-[20px] sm:text-[length:var(--size-h6)] text-[#030024] text-left">
          {title}
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 font-inter font-semibold text-[13px] text-[var(--text-dark)]">
            <span style={{ backgroundColor: LEFT_COLOR }} className="size-3 rounded-[3px] inline-block" />
            {leftName}
          </span>
          <span className="inline-flex items-center gap-2 font-inter font-semibold text-[13px] text-[var(--text-dark)]">
            <span style={{ backgroundColor: RIGHT_COLOR }} className="size-3 rounded-[3px] inline-block" />
            {rightName}
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <div className="h-[300px] w-full min-w-[440px]">
          <EChart
            option={option}
            className="size-full"
            ariaLabel={`Comparativo de barras: ${title} (${leftName} vs ${rightName})`}
          />
        </div>
      </div>
    </div>
  );
};

const ComparativeDonutCard: React.FC<{
  title: string;
  leftName: string;
  rightName: string;
  leftPercent: number;
  rightPercent: number;
}> = ({ title, leftName, rightName, leftPercent, rightPercent }) => {
  const total = leftPercent + rightPercent || 100;
  const leftShare = Math.round((leftPercent / total) * 100);
  const rightShare = 100 - leftShare;

  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[420px] items-center justify-center p-[24px] rounded-[32px] w-full">
      <GraficoPizza
        titulo={title}
        className="max-w-[360px] [&_p:first-child]:whitespace-normal"
        slices={[
          {
            label: `${leftName} (${leftPercent}%)`,
            percent: leftShare,
            color: LEFT_COLOR,
            legendBgClass: 'bg-[var(--cta-70)]',
          },
          {
            label: `${rightName} (${rightPercent}%)`,
            percent: rightShare,
            color: RIGHT_COLOR,
            legendBgClass: 'bg-[var(--orange-60)]',
          },
        ]}
      />
    </div>
  );
};

const ComparativeQATable: React.FC<{
  leftName: string;
  rightName: string;
  leftQA: QAItem[];
  rightQA: QAItem[];
}> = ({ leftName, rightName, leftQA, rightQA }) => (
  <div className="overflow-x-auto w-full rounded-[20px] border border-[#afafaf] border-solid bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)]">
    <table className="w-full min-w-[600px] table-fixed border-collapse text-center">
      <thead>
        <tr className="bg-[var(--cta-10)]">
          <th className="w-[46%] py-[16px] px-4 font-inter font-bold text-[18px] lg:text-[20px] text-[var(--text-dark)] border-r border-[#afafaf] text-left align-middle">
            Critério
          </th>
          <th className="w-[27%] py-[16px] px-4 font-inter font-bold text-[18px] lg:text-[20px] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
            <span className="inline-flex items-center justify-center gap-2">
              <span style={{ backgroundColor: LEFT_COLOR }} className="size-3 rounded-full inline-block" />
              {leftName}
            </span>
          </th>
          <th className="w-[27%] py-[16px] px-4 font-inter font-bold text-[18px] lg:text-[20px] text-[var(--text-dark)] text-center align-middle">
            <span className="inline-flex items-center justify-center gap-2">
              <span style={{ backgroundColor: RIGHT_COLOR }} className="size-3 rounded-full inline-block" />
              {rightName}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {leftQA.map((item, idx) => {
          const rightAnswer = rightQA[idx]?.a ?? 'Não declarado';
          return (
            <tr key={item.q} className="border-t border-[#afafaf]/40">
              <td className="py-[16px] px-4 font-inter font-normal text-[16px] text-[var(--text-dark)] border-r border-[#afafaf] text-left align-middle">
                {item.q}
              </td>
              <td className="py-[16px] px-4 font-inter font-bold text-[16px] text-[var(--text-dark)] border-r border-[#afafaf] text-center align-middle">
                {item.a}
              </td>
              <td className="py-[16px] px-4 font-inter font-bold text-[16px] text-[var(--text-dark)] text-center align-middle">
                {rightAnswer}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

function buildVerdict(left: ModeloDetalhe, right: ModeloDetalhe): string[] {
  if (left.id === right.id) {
    return [
      `Você selecionou o mesmo modelo (${left.nome}) nos dois lados.`,
      'Escolha um segundo modelo diferente para comparar.',
    ];
  }

  const lines: string[] = [];

  if (left.metricasDeclaradas > right.metricasDeclaradas) {
    lines.push(
      `${left.nome} é mais transparente (${left.metricasDeclaradas}/${left.metricasTotal} vs. ${right.metricasDeclaradas}/${right.metricasTotal} métricas)`
    );
  } else if (right.metricasDeclaradas > left.metricasDeclaradas) {
    lines.push(
      `${right.nome} é mais transparente (${right.metricasDeclaradas}/${right.metricasTotal} vs. ${left.metricasDeclaradas}/${left.metricasTotal} métricas)`
    );
  } else {
    lines.push(
      `Empate em transparência (${left.metricasDeclaradas}/${left.metricasTotal} métricas declaradas)`
    );
  }

  const leftClean = left.recursos.donut2.slices[0]?.percent ?? 0;
  const rightClean = right.recursos.donut2.slices[0]?.percent ?? 0;
  const leftWater = left.ambiental.donuts[1].slices[0]?.percent ?? 0;
  const rightWater = right.ambiental.donuts[1].slices[0]?.percent ?? 0;
  const leftSustScore = leftClean + leftWater;
  const rightSustScore = rightClean + rightWater;

  if (leftSustScore > rightSustScore) {
    lines.push(`${left.nome} é mais sustentável`);
  } else if (rightSustScore > leftSustScore) {
    lines.push(`${right.nome} é mais sustentável`);
  } else {
    lines.push('Desempenho ambiental equivalente');
  }

  const leftAcc = left.resultados.donut1.slices[0]?.percent ?? 0;
  const rightAcc = right.resultados.donut1.slices[0]?.percent ?? 0;
  if (leftAcc > rightAcc) {
    lines.push(`${left.nome} tem maior precisão (${leftAcc}% vs. ${rightAcc}%)`);
  } else if (rightAcc > leftAcc) {
    lines.push(`${right.nome} tem maior precisão (${rightAcc}% vs. ${leftAcc}%)`);
  }

  return lines;
}

type CompararModelosPageProps = {
  initialLeftId?: string;
};

export const CompararModelosPage: React.FC<CompararModelosPageProps> = ({
  initialLeftId = 'gemini',
}) => {
  const [modelLeftId, setModelLeftId] = useState(initialLeftId);
  const [modelRightId, setModelRightId] = useState(
    initialLeftId === 'chatgpt' ? 'gemini' : 'chatgpt'
  );
  const [openAccordions, setOpenAccordions] = useState<Record<CompareAreaKey, boolean>>({
    ambiental: true,
    acesso: false,
    recursos: false,
    dados: false,
    resultados: false,
    desenvolvimento: false,
    ods: false,
  });

  const left = useMemo(() => getModeloDetalhe(modelLeftId), [modelLeftId]);
  const right = useMemo(() => getModeloDetalhe(modelRightId), [modelRightId]);
  const leftCat = useMemo(
    () => MODELOS_CATALOGO.find((m) => m.id === left.id) ?? MODELOS_CATALOGO[0],
    [left.id]
  );
  const rightCat = useMemo(
    () => MODELOS_CATALOGO.find((m) => m.id === right.id) ?? MODELOS_CATALOGO[1],
    [right.id]
  );

  const verdictLines = useMemo(() => buildVerdict(left, right), [left, right]);

  const leftPct = Math.round((left.metricasDeclaradas / left.metricasTotal) * 100);
  const rightPct = Math.round((right.metricasDeclaradas / right.metricasTotal) * 100);

  const toggleAccordion = (key: CompareAreaKey) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Comparação de modelos"
    >
      {/* Título e introdução */}
      <section className="flex flex-col gap-[24px] items-start leading-normal text-[var(--text-dark)] w-full">
        <h1 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
          Comparação de modelos
        </h1>
        <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
          Selecione dois modelos de inteligência artificial para comparar lado a lado o nível de transparência, os impactos ambientais, o uso de recursos, a política de dados, o desempenho e o alinhamento aos Objetivos de Desenvolvimento Sustentável (ODS).
        </p>
      </section>

      {/* Seletores VS + Veredito */}
      <section className="flex flex-col gap-[24px] items-center w-full">
        <div className="flex flex-col lg:flex-row gap-[36px] items-center justify-center w-full">
          {/* Modelo 1 */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[32px] items-center justify-center px-4 sm:px-[64px] py-[32px] rounded-[12px]">
            <ModelSelector
              selectedId={left.id}
              onChange={setModelLeftId}
              ariaLabel="Selecionar primeiro modelo"
              accentColor={LEFT_COLOR}
            />
            <div className="flex flex-col gap-[18px] items-center">
              <div className="bg-white border border-[#afafaf] border-solid relative rounded-[500px] shrink-0 size-[220px] sm:size-[259px] overflow-hidden flex items-center justify-center p-10">
                <img
                  alt={left.logoAlt}
                  src={left.logo}
                  className="max-h-full max-w-full object-contain block"
                />
              </div>
              <div className="flex flex-col gap-[18px] items-center w-full">
                <div className="flex flex-col gap-[8px] items-center w-full">
                  <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[26px] sm:text-[length:var(--size-h5)] text-center whitespace-nowrap">
                    {left.nome}
                  </h2>
                  <div className="flex gap-[24px] items-center justify-center">
                    <span className="font-inter font-semibold text-[12px] text-[#afafaf] whitespace-nowrap">
                      Lançado em {left.dataLancamento}
                    </span>
                    <span
                      className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                      data-name="Chip - área"
                    >
                      {left.setor}
                    </span>
                  </div>
                </div>
                <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-[#030024] text-center max-w-[373px]">
                  {leftCat.descricao}
                </p>
              </div>
            </div>
          </div>

          {/* VS */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-center rounded-full shrink-0 size-[72px] lg:size-[100px]">
            <span className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[28px] lg:text-[length:var(--size-h5)] text-center whitespace-nowrap">
              VS
            </span>
          </div>

          {/* Modelo 2 */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[32px] items-center justify-center px-4 sm:px-[64px] py-[32px] rounded-[12px]">
            <ModelSelector
              selectedId={right.id}
              onChange={setModelRightId}
              ariaLabel="Selecionar segundo modelo"
              accentColor={RIGHT_COLOR}
            />
            <div className="flex flex-col gap-[18px] items-center">
              <div className="bg-white border border-[#afafaf] border-solid relative rounded-[500px] shrink-0 size-[220px] sm:size-[259px] overflow-hidden flex items-center justify-center p-10">
                <img
                  alt={right.logoAlt}
                  src={right.logo}
                  className="max-h-full max-w-full object-contain block"
                />
              </div>
              <div className="flex flex-col gap-[18px] items-center w-full">
                <div className="flex flex-col gap-[8px] items-center w-full">
                  <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[26px] sm:text-[length:var(--size-h5)] text-center whitespace-nowrap">
                    {right.nome}
                  </h2>
                  <div className="flex gap-[24px] items-center justify-center">
                    <span className="font-inter font-semibold text-[12px] text-[#afafaf] whitespace-nowrap">
                      Lançado em {right.dataLancamento}
                    </span>
                    <span
                      className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                      data-name="Chip - área"
                    >
                      {right.setor}
                    </span>
                  </div>
                </div>
                <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-[#030024] text-center max-w-[373px]">
                  {rightCat.descricao}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Veredito */}
        <div className="flex flex-col font-inter font-normal gap-[12px] items-center leading-normal text-[var(--text-dark)] text-[length:var(--size-p)] text-center w-full">
          <p>Veredito:</p>
          <div
            className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[12px] items-center justify-center px-[24px] py-[24px] rounded-[24px] w-full max-w-[460px]"
            data-name="Grande número"
          >
            {verdictLines.map((line) => (
              <p key={line} className="w-full font-semibold text-[18px]">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Comparação de transparência */}
      <section className="flex flex-col gap-[48px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Comparação de transparência
        </h2>

        <div className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start w-full">
            <p className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[length:var(--size-small)] flex items-center gap-2">
              <span style={{ backgroundColor: LEFT_COLOR }} className="size-3 rounded-full inline-block" />
              <span>{left.nome}</span>
              <span className={left.transparenciaCorClass}>— {left.transparenciaTexto}</span>
            </p>
            <div
              role="progressbar"
              aria-valuenow={left.metricasDeclaradas}
              aria-valuemin={0}
              aria-valuemax={left.metricasTotal}
              className="h-[16px] w-full overflow-hidden rounded-full bg-[#afafaf]/40"
            >
              <div
                style={{ width: `${leftPct}%`, backgroundColor: LEFT_COLOR }}
                className="h-full rounded-full transition-all duration-500"
              />
            </div>
            <div className="flex items-center justify-end w-full">
              <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
                {left.metricasDeclaradas}/{left.metricasTotal} métricas declaradas ({leftPct}%)
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] items-start w-full">
            <p className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[length:var(--size-small)] flex items-center gap-2">
              <span style={{ backgroundColor: RIGHT_COLOR }} className="size-3 rounded-full inline-block" />
              <span>{right.nome}</span>
              <span className={right.transparenciaCorClass}>— {right.transparenciaTexto}</span>
            </p>
            <div
              role="progressbar"
              aria-valuenow={right.metricasDeclaradas}
              aria-valuemin={0}
              aria-valuemax={right.metricasTotal}
              className="h-[16px] w-full overflow-hidden rounded-full bg-[#afafaf]/40"
            >
              <div
                style={{ width: `${rightPct}%`, backgroundColor: RIGHT_COLOR }}
                className="h-full rounded-full transition-all duration-500"
              />
            </div>
            <div className="flex items-center justify-end w-full">
              <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
                {right.metricasDeclaradas}/{right.metricasTotal} métricas declaradas ({rightPct}%)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Comparação de dados */}
      <section className="flex flex-col gap-[40px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Comparação de dados
        </h2>

        <div className="flex flex-col gap-[24px] items-start w-full">
          {COMPARISON_AREAS.map((area, idx) => {
            const isOpen = openAccordions[area.key];
            return (
              <div key={area.key} className="flex flex-col gap-[32px] w-full">
                <button
                  type="button"
                  onClick={() => toggleAccordion(area.key)}
                  aria-expanded={isOpen}
                  className={`flex items-center justify-between gap-4 w-full text-left cursor-pointer group ${
                    idx > 0 ? 'border-t border-[#afafaf] pt-[18px]' : ''
                  }`}
                >
                  <div className="flex gap-[18px] items-center min-w-0">
                    <div className="bg-[var(--card)] border border-[var(--cta-20)] rounded-full shrink-0 size-[56px] sm:size-[73px] flex items-center justify-center">
                      {AREA_ICONS[area.key]}
                    </div>
                    <div className="flex flex-col gap-[8px] items-start justify-center min-w-0">
                      <span className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[20px] sm:text-[length:var(--size-h6)] break-words group-hover:text-[var(--cta-70)] transition-colors">
                        {area.title}
                      </span>
                      <div className="flex flex-wrap gap-[10px] items-start">
                        {area.chips.map((chip) => (
                          <span
                            key={chip}
                            className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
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

                {isOpen && area.key === 'ambiental' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                    {left.ambiental.promptCharts.map((leftChart, chartIdx) => {
                      const rightChart = right.ambiental.promptCharts[chartIdx];
                      const unit = extractMetricUnit(leftChart.yLabels[0] ?? '');
                      return (
                        <GroupedBarChartCard
                          key={`${left.id}-${right.id}-${leftChart.title}`}
                          title={leftChart.title}
                          categories={leftChart.bars.map((b) => b.year)}
                          leftName={left.nome}
                          rightName={right.nome}
                          leftValues={leftChart.bars.map((b) =>
                            b.heightPx !== undefined ? parseMetricNumber(b.value) : null
                          )}
                          rightValues={rightChart.bars.map((b) =>
                            b.heightPx !== undefined ? parseMetricNumber(b.value) : null
                          )}
                          leftRawLabels={leftChart.bars.map((b) => b.value ?? 'Não declarado')}
                          rightRawLabels={rightChart.bars.map((b) => b.value ?? 'Não declarado')}
                          unit={unit}
                        />
                      );
                    })}

                    <ComparativeDonutCard
                      title="Reposição de água doce (2025)"
                      leftName={left.nome}
                      rightName={right.nome}
                      leftPercent={left.ambiental.donuts[1].slices[0]?.percent ?? 0}
                      rightPercent={right.ambiental.donuts[1].slices[0]?.percent ?? 0}
                    />
                  </div>
                )}

                {isOpen && area.key === 'acesso' && (
                  <ComparativeQATable
                    leftName={left.nome}
                    rightName={right.nome}
                    leftQA={left.acesso.qa}
                    rightQA={right.acesso.qa}
                  />
                )}

                {isOpen && area.key === 'recursos' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                    <ComparativeDonutCard
                      title="Consumo de energia dos data centers vs. setor"
                      leftName={left.nome}
                      rightName={right.nome}
                      leftPercent={left.recursos.donut1.slices[0]?.percent ?? 0}
                      rightPercent={right.recursos.donut1.slices[0]?.percent ?? 0}
                    />

                    <GroupedBarChartCard
                      key={`${left.id}-${right.id}-rec-bar1`}
                      title={left.recursos.bar1.title}
                      categories={left.recursos.bar1.bars.map((b) => b.label)}
                      leftName={left.nome}
                      rightName={right.nome}
                      leftValues={left.recursos.bar1.bars.map((b) => parseMetricNumber(b.value))}
                      rightValues={right.recursos.bar1.bars.map((b) => parseMetricNumber(b.value))}
                      leftRawLabels={left.recursos.bar1.bars.map((b) => b.value)}
                      rightRawLabels={right.recursos.bar1.bars.map((b) => b.value)}
                      unit="%"
                    />

                    <GroupedBarChartCard
                      key={`${left.id}-${right.id}-rec-bar2`}
                      title={left.recursos.bar2.title}
                      categories={['2025', 'Meta 2030']}
                      leftName={left.nome}
                      rightName={right.nome}
                      leftValues={left.recursos.bar2.bars.map((b) => parseMetricNumber(b.value))}
                      rightValues={right.recursos.bar2.bars.map((b) => parseMetricNumber(b.value))}
                      leftRawLabels={left.recursos.bar2.bars.map((b) => b.value)}
                      rightRawLabels={right.recursos.bar2.bars.map((b) => b.value)}
                      unit="%"
                    />

                    <ComparativeDonutCard
                      title="Emissões com energia limpa"
                      leftName={left.nome}
                      rightName={right.nome}
                      leftPercent={left.recursos.donut2.slices[0]?.percent ?? 0}
                      rightPercent={right.recursos.donut2.slices[0]?.percent ?? 0}
                    />
                  </div>
                )}

                {isOpen && area.key === 'dados' && (
                  <ComparativeQATable
                    leftName={left.nome}
                    rightName={right.nome}
                    leftQA={left.dados.qa}
                    rightQA={right.dados.qa}
                  />
                )}

                {isOpen && area.key === 'resultados' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                    <GroupedBarChartCard
                      key={`${left.id}-${right.id}-res-bar1`}
                      title={left.resultados.bar1.title}
                      categories={left.resultados.bar1.bars.map((b) => b.label)}
                      leftName={left.nome}
                      rightName={right.nome}
                      leftValues={left.resultados.bar1.bars.map((b) => parseMetricNumber(b.value))}
                      rightValues={right.resultados.bar1.bars.map((b) => parseMetricNumber(b.value))}
                      leftRawLabels={left.resultados.bar1.bars.map((b) => b.value)}
                      rightRawLabels={right.resultados.bar1.bars.map((b) => b.value)}
                      unit="%"
                    />

                    <GroupedBarChartCard
                      key={`${left.id}-${right.id}-res-bar2`}
                      title={left.resultados.bar2.title}
                      categories={left.resultados.bar2.bars.map((b) => b.label)}
                      leftName={left.nome}
                      rightName={right.nome}
                      leftValues={left.resultados.bar2.bars.map((b) => parseMetricNumber(b.value))}
                      rightValues={right.resultados.bar2.bars.map((b) => parseMetricNumber(b.value))}
                      leftRawLabels={left.resultados.bar2.bars.map((b) => b.value)}
                      rightRawLabels={right.resultados.bar2.bars.map((b) => b.value)}
                      unit="%"
                    />

                    <ComparativeDonutCard
                      title="Precisão ao responder questões"
                      leftName={left.nome}
                      rightName={right.nome}
                      leftPercent={left.resultados.donut1.slices[0]?.percent ?? 0}
                      rightPercent={right.resultados.donut1.slices[0]?.percent ?? 0}
                    />

                    <ComparativeDonutCard
                      title="Precisão geral do modelo"
                      leftName={left.nome}
                      rightName={right.nome}
                      leftPercent={left.resultados.donut2.slices[0]?.percent ?? 0}
                      rightPercent={right.resultados.donut2.slices[0]?.percent ?? 0}
                    />
                  </div>
                )}

                {isOpen && area.key === 'desenvolvimento' && (
                  <ComparativeQATable
                    leftName={left.nome}
                    rightName={right.nome}
                    leftQA={left.desenvolvimento.qa}
                    rightQA={right.desenvolvimento.qa}
                  />
                )}

                {isOpen && area.key === 'ods' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] w-full">
                    {[
                      { model: left, color: LEFT_COLOR },
                      { model: right, color: RIGHT_COLOR },
                    ].map(({ model, color }, sideIdx) => (
                      <div
                        key={`${sideIdx}-${model.id}`}
                        className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] rounded-[32px] p-6 flex flex-col gap-4 w-full"
                      >
                        <h3 className="font-inter font-bold text-[20px] text-[var(--text-dark)] flex items-center gap-2">
                          <span style={{ backgroundColor: color }} className="size-3 rounded-full inline-block" />
                          {model.nome} ({model.ods.items.length} ODS)
                        </h3>
                        <div className="flex flex-col gap-3">
                          {model.ods.items.map((ods) => (
                            <div
                              key={ods.num}
                              className="flex items-start gap-3 bg-[var(--superfice)] rounded-[16px] p-3"
                            >
                              <span
                                style={{ backgroundColor: ods.bg }}
                                className="px-2.5 py-1 rounded-[8px] font-inter font-bold text-[12px] text-white shrink-0 whitespace-nowrap"
                              >
                                ODS {ods.num}
                              </span>
                              <div className="min-w-0">
                                <p className="font-inter font-semibold text-[14px] text-[var(--text-dark)]">
                                  {ods.title}
                                </p>
                                <p className="font-inter text-[13px] text-[#030024d9]">
                                  {ods.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
