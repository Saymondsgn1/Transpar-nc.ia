import React from 'react';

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

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad),
  };
}

function buildDonutSlicePath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const GraficoPizza: React.FC<GraficoPizzaProps> = ({
  titulo = 'Consumo de água',
  slices = DEFAULT_SLICES,
  className,
}) => {
  const total = slices.reduce((sum, s) => sum + s.percent, 0) || 100;
  const cx = 105;
  const cy = 105;
  const outerR = 102;
  const innerR = 49;
  const labelR = (outerR + innerR) / 2;

  const computed = slices.reduce<
    Array<GraficoPizzaSlice & { path: string; labelX: number; labelY: number; endAngle: number }>
  >((acc, slice) => {
    const startAngle = acc.length > 0 ? acc[acc.length - 1].endAngle : 0;
    const sweep = (slice.percent / total) * 360;
    const endAngle = startAngle + sweep;
    const midAngle = startAngle + sweep / 2;
    const labelPos = polarToCartesian(cx, cy, labelR, midAngle);

    acc.push({
      ...slice,
      endAngle,
      path: buildDonutSlicePath(cx, cy, outerR, innerR, startAngle, endAngle),
      labelX: (labelPos.x / 210) * 100,
      labelY: (labelPos.y / 210) * 100,
    });
    return acc;
  }, []);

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
          <svg
            viewBox="0 0 210 210"
            className="block size-full"
            role="img"
            aria-label={`Gráfico de rosca: ${titulo}`}
          >
            {computed.map((slice) => (
              <path
                key={slice.label}
                d={slice.path}
                fill={slice.color}
                stroke="var(--card)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            ))}
          </svg>

          {computed.map((slice) => (
            <p
              key={slice.label}
              style={{ left: `${slice.labelX}%`, top: `${slice.labelY}%` }}
              className={`-translate-x-1/2 -translate-y-1/2 absolute font-inter font-bold leading-normal text-[16px] text-center whitespace-nowrap pointer-events-none ${
                slice.darkText ? 'text-[var(--text-dark)]' : 'text-white'
              }`}
            >
              {slice.percent}%
            </p>
          ))}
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
