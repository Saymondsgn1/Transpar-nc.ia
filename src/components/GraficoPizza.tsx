import React, { useMemo } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { useLanguage } from '../i18n/LanguageContext';
import { EChart } from './EChart';

export type GraficoPizzaSlice = {
  label: string;
  percent: number;
  color: string;
  legendBgClass: string;
  darkText?: boolean;
};

type GraficoPizzaProps = {
  titulo?: string;
  slices?: GraficoPizzaSlice[];
  className?: string;
};

const DEFAULT_SLICES: GraficoPizzaSlice[] = [
  { label: 'Agricultura', percent: 72, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
  { label: 'Indústria', percent: 16, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
  { label: 'Uso urbano', percent: 12, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
];

const CSS_VAR_HEX: Record<string, string> = {
  'var(--cta-90)': '#030024',
  'var(--cta-80)': '#070051',
  'var(--cta-70)': '#09006b',
  'var(--cta-60)': '#171874',
  'var(--cta-50)': '#251d7d',
  'var(--cta-40)': '#405fa4',
  'var(--cta-30)': '#6b7ebd',
  'var(--cta-20)': '#999bc8',
  'var(--cta-10)': '#ebebff',
  'var(--cta-05)': '#f3f6ff',
};

function resolveColor(color: string): string {
  return CSS_VAR_HEX[color] ?? color;
}

export const GraficoPizza: React.FC<GraficoPizzaProps> = ({
  titulo = 'Consumo de água',
  slices = DEFAULT_SLICES,
  className,
}) => {
  const { t } = useLanguage();
  const option = useMemo<EChartsCoreOption>(() => {
    return {
      animation: true,
      animationDuration: 1200,
      animationEasing: 'cubicOut',
      tooltip: {
        trigger: 'item',
        confine: true,
        backgroundColor: '#030024',
        borderColor: '#405fa4',
        borderWidth: 1,
        textStyle: {
          color: '#f3f6ff',
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          fontWeight: 600,
        },
        formatter: '{b}: <b>{c}%</b>',
      },
      series: [
        {
          name: titulo,
          type: 'pie',
          animationType: 'expansion',
          animationDuration: 1400,
          animationDelay: 150,
          animationEasing: 'cubicOut',
          radius: ['46%', '94%'],
          center: ['50%', '50%'],
          startAngle: 90,
          avoidLabelOverlap: false,
          itemStyle: {
            borderColor: '#f3f6ff',
            borderWidth: 3,
            borderJoin: 'round',
          },
          emphasis: {
            scale: true,
            scaleSize: 5,
          },
          labelLine: {
            show: false,
          },
          data: slices.map((slice) => ({
            name: slice.label,
            value: slice.percent,
            itemStyle: {
              color: resolveColor(slice.color),
            },
            label: {
              show: slice.percent >= 7,
              position: 'inside',
              formatter: `${slice.percent}%`,
              color: slice.darkText ? '#030024' : '#ffffff',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: 15,
            },
          })),
        },
      ],
    };
  }, [slices, titulo]);

  return (
    <div
      className={`flex flex-col gap-[24px] items-center relative shrink-0 w-full max-w-[322px] ${className ?? ''}`}
      data-name="Gráfico pizza"
    >
      <p className="font-inter font-semibold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] text-center whitespace-nowrap">
        {titulo}
      </p>

      <div className="flex flex-col gap-[16px] items-center relative shrink-0 w-full">
        <div className="relative shrink-0 size-[204px]">
          <EChart
            option={option}
            className="size-[204px]"
            ariaLabel={t.modeloAberto.donutChartAria(titulo)}
          />
        </div>

        <div className="flex flex-wrap gap-[21.333px] min-h-[60.718px] items-center justify-center w-full max-w-[322px]">
          {slices.map((item) => (
            <div key={item.label} className="flex gap-[8.205px] items-center justify-center shrink-0">
              <div
                className={`${item.legendBgClass} border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]`}
              />
              <p className="font-inter font-semibold leading-normal text-[length:var(--size-small)] text-[var(--cta-90)] text-center whitespace-nowrap">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
