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
      className={`flex flex-col gap-[24px] items-center relative shrink-0 w-full max-w-[434px] ${className ?? ''}`}
      data-name="Gráfico pizza"
    >
      <p className="font-inter font-bold leading-normal text-[var(--cta-90)] text-[26px] sm:text-[length:var(--size-h5)] text-center whitespace-nowrap">
        {titulo}
      </p>

      <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
        <div className="relative shrink-0 size-[272px]">
          <div className="absolute left-0 size-[272px] top-0">
            <img alt="" src="/assets/4a91b.svg" width={272} height={272} className="block size-full" />
          </div>
          <div className="absolute left-0 size-[272px] top-0">
            <img alt="" src="/assets/6b4f7.svg" width={272} height={272} className="block size-full" />
          </div>
          <div className="absolute left-0 size-[272px] top-0">
            <div className="absolute inset-[3.1%_0_0_0]">
              <img alt="" src="/assets/3191b.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute left-0 size-[272px] top-0">
            <div className="absolute inset-[26.77%_0_0_0]">
              <img alt="" src="/assets/45891.svg" className="block max-w-none size-full" />
            </div>
          </div>

          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[128.5px] text-[length:var(--size-h6)] text-center text-white top-[186px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[220.5px] text-[length:var(--size-h6)] text-center text-white top-[82px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[142.66px] text-[length:var(--size-h6)] text-center text-white top-[33.29px] whitespace-nowrap">
            20%
          </p>
          <p className="-translate-x-1/2 absolute font-inter font-bold leading-normal left-[75.79px] text-[var(--text-dark)] text-[length:var(--size-h6)] text-center top-[54.28px] whitespace-nowrap">
            20%
          </p>
        </div>

        <div className="flex flex-wrap gap-[26px] min-h-[78px] items-center justify-center w-full">
          {LEGEND_ITEMS.map((item, idx) => (
            <div key={idx} className="flex gap-[10px] items-center justify-center shrink-0">
              <div
                className={`${item.colorClass} border-2 border-[var(--cta-90)] border-solid rounded-[4px] shrink-0 size-[24px]`}
              />
              <p className="font-pt font-normal leading-normal text-[20px] text-[var(--cta-90)] text-center whitespace-nowrap">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
