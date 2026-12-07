import React from 'react';

type GrandeNumeroProps = {
  propriedade1?: 'Padrão' | 'Variante 2';
  numero?: string;
  legenda: React.ReactNode;
  legendaSize?: 'small' | 'p';
  className?: string;
};

export const GrandeNumero: React.FC<GrandeNumeroProps> = ({
  propriedade1 = 'Padrão',
  numero = 'R$ 00000',
  legenda,
  legendaSize = 'small',
  className,
}) => {
  if (propriedade1 === 'Variante 2') {
    return (
      <div
        className={`bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col items-center justify-center px-[18px] py-[24px] relative rounded-[32px] shrink-0 w-full sm:w-[300.85px] ${className ?? ''}`}
        data-name="Grande número"
      >
        <div className="flex flex-col gap-[12px] items-center justify-center w-full">
          <div className="flex items-center justify-center w-[77px]">
            <div className="relative shrink-0 size-[77.15px]" data-name="akar-icons:search">
              <img
                alt=""
                src="/assets/5bfaf.svg"
                width={77}
                height={77}
                className="block size-full"
              />
            </div>
          </div>
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[length:var(--size-small)] text-center break-words">
            {legenda}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[12px] items-center justify-center leading-normal px-[18px] py-[24px] relative rounded-[32px] shrink-0 text-[var(--text-dark)] text-center break-words ${className ?? 'w-full sm:w-[300.85px]'}`}
      data-name="Grande número"
    >
      <p className="font-inter font-bold w-full text-[length:var(--size-h3)]">{numero}</p>
      <p
        className={`font-inter font-normal w-full ${
          legendaSize === 'p' ? 'text-[length:var(--size-p)]' : 'text-[length:var(--size-small)]'
        }`}
      >
        {legenda}
      </p>
    </div>
  );
};
