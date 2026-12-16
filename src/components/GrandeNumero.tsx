import React from 'react';

type GrandeNumeroProps = {
  propriedade1?: 'Padrão' | 'Variante 2';
  numero?: string;
  legenda: React.ReactNode;
  legendaSize?: 'small' | 'p';
  labelFirst?: boolean;
  numeroSize?: 'h3' | 'h5';
  numeroClassName?: string;
  icon?: React.ReactNode;
  className?: string;
};

export const GrandeNumero: React.FC<GrandeNumeroProps> = ({
  propriedade1 = 'Padrão',
  numero = 'R$ 00000',
  legenda,
  legendaSize = 'small',
  labelFirst = false,
  numeroSize,
  numeroClassName,
  icon,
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
              {icon ?? (
                <img
                  alt=""
                  src="/assets/5bfaf.svg"
                  width={77}
                  height={77}
                  className="block size-full"
                />
              )}
            </div>
          </div>
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[length:var(--size-small)] text-center break-words">
            {legenda}
          </p>
        </div>
      </div>
    );
  }

  const resolvedNumeroSize = numeroSize ?? (labelFirst ? 'h5' : 'h3');
  const numeroSizeClass =
    resolvedNumeroSize === 'h5'
      ? 'text-[length:var(--size-h5)]'
      : 'text-[length:var(--size-h3)]';
  const legendaSizeClass =
    legendaSize === 'p' || labelFirst
      ? 'text-[length:var(--size-p)]'
      : 'text-[length:var(--size-small)]';

  const numeroEl = (
    <p
      className={`font-inter font-bold w-full ${numeroSizeClass} ${
        numeroClassName ?? ''
      }`}
    >
      {numero}
    </p>
  );

  const legendaEl = (
    <p className={`font-inter font-normal w-full ${legendaSizeClass}`}>
      {legenda}
    </p>
  );

  return (
    <div
      className={`bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[12px] items-center justify-center leading-normal px-[18px] py-[24px] relative rounded-[32px] shrink-0 text-[var(--text-dark)] text-center break-words ${className ?? 'w-full sm:w-[300.85px]'}`}
      data-name="Grande número"
    >
      {labelFirst ? (
        <>
          {legendaEl}
          {numeroEl}
        </>
      ) : (
        <>
          {numeroEl}
          {legendaEl}
        </>
      )}
    </div>
  );
};
