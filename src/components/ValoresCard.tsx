import React from 'react';

type ValoresCardProps = {
  titulo?: string;
  descricao?: string;
  icon?: React.ReactNode;
};

export const ValoresCard: React.FC<ValoresCardProps> = ({
  titulo = 'Transparência',
  descricao = 'Dados claros sobre como cada IA funciona',
  icon,
}) => {
  return (
    <div
      className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex gap-[14px] items-center relative w-full"
      data-name="Valores"
    >
      <div
        className="bg-[var(--card)] overflow-hidden relative rounded-[72.035px] shrink-0 size-[72.035px] flex items-center justify-center"
        data-name="Home"
      >
        <div className="relative size-[36px]" data-name="akar-icons:search">
          {icon ?? (
            <img
              alt=""
              src="/assets/36cb5.svg"
              width={36}
              height={36}
              className="block size-[36px]"
            />
          )}
        </div>
      </div>

      <div className="bg-[var(--card)] flex flex-1 flex-col h-[70.868px] items-start justify-center overflow-hidden px-5 sm:px-[32px] py-[10px] rounded-[12px] min-w-0">
        <div className="flex flex-col items-start leading-normal w-full min-w-0">
          <p className="font-inter font-bold text-[var(--text-dark)] text-[length:var(--size-h6)] truncate w-full">
            {titulo}
          </p>
          <p className="font-inter font-normal h-[21.868px] overflow-hidden text-[16px] text-black text-ellipsis w-full whitespace-nowrap">
            {descricao}
          </p>
        </div>
      </div>
    </div>
  );
};
