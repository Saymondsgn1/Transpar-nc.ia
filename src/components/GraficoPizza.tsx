import React from 'react';

type GraficoPizzaProps = {
  titulo?: string;
  className?: string;
};

const LEGEND_ITEMS = [
  { colorClass: 'bg-[var(--cta-60)]', label: 'Lorem ipsum' },
  { colorClass: 'bg-[var(--cta-20)]', label: 'Lorem ipsum' },
  { colorClass: 'bg-[var(--cta-40)]', label: 'Lorem ipsum' },
  { colorClass: 'bg-[var(--cta-05)]', label: 'Lorem ipsum' },
];

export const GraficoPizza: React.FC<GraficoPizzaProps> = ({
  titulo = 'Consumo de água',
  className,
}) => {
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
          <div className="absolute left-0 size-[204px] top-0">
            <div className="absolute inset-[-1.47%]">
              <img alt="" src="/assets/7e0593d5a5e4b431.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute left-0 size-[204px] top-0">
            <div className="absolute inset-[48.53%_-1.47%_-1.47%_24.87%]">
              <img alt="" src="/assets/f7c7e7295cce92ac.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute left-0 size-[204px] top-0">
            <div className="absolute inset-[13.42%_59.1%_3.63%_-1.47%]">
              <img alt="" src="/assets/cb6f1b6f7b87c055.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute left-0 size-[204px] top-0">
            <div className="absolute inset-[-1.47%_21.86%_64.08%_10.86%]">
              <img alt="" src="/assets/049229201a187455.svg" className="block max-w-none size-full" />
            </div>
          </div>

          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[140.5px] text-[18.337px] text-center text-white top-[154.11px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[170.52px] text-[18.337px] text-center text-white top-[58.07px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[30.7px] text-[var(--text-dark)] text-[18.337px] text-center top-[106.97px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[92.58px] text-[var(--text-dark)] text-[18.337px] text-center top-[15.28px] whitespace-nowrap">
            20%
          </p>
        </div>

        <div className="flex flex-wrap gap-[21.333px] min-h-[60.718px] items-center justify-center w-full max-w-[322px]">
          {LEGEND_ITEMS.map((item, idx) => (
            <div key={idx} className="flex gap-[8.205px] items-center justify-center shrink-0">
              <div
                className={`${item.colorClass} border-[1.641px] border-[var(--cta-90)] border-solid rounded-[3.282px] shrink-0 size-[19.692px]`}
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
